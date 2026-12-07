import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { articlesBySection } from "@/lib/content/articles";
import type { CategoryId } from "@/lib/content/types";
import { buildMetadata } from "@/lib/seo";

type TopicConfig = {
  slug: string;
  label: string;
  description: string;
  categories: CategoryId[];
};

const topics: TopicConfig[] = [
  {
    slug: "electric-vehicles",
    label: "Electric vehicles",
    description:
      "EV launches, charging infrastructure, battery technology and the realities of electric ownership in the UK.",
    categories: ["electric-vehicles"],
  },
  {
    slug: "technology",
    label: "Technology",
    description:
      "Software, screens, driver assistance and the connected-car questions that affect buyers and owners.",
    categories: ["car-technology"],
  },
  {
    slug: "industry",
    label: "Industry",
    description:
      "Pricing, policy and the business of selling cars in Britain, explained without the jargon.",
    categories: ["industry-insights", "automotive-news"],
  },
  {
    slug: "performance",
    label: "Performance",
    description:
      "Hot hatches, sports cars and the machines that make driving more than transport.",
    categories: ["performance-cars"],
  },
];

const allTopics = [
  { label: "All news", href: "/news" },
  ...topics.map((topic) => ({ label: topic.label, href: `/news/topic/${topic.slug}` })),
];

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return topics.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  const config = topics.find((item) => item.slug === topic);
  if (!config) return {};
  return buildMetadata({
    title: `${config.label} news`,
    description: config.description,
    path: `/news/topic/${topic}`,
  });
}

export default async function NewsTopicPage({ params }: Props) {
  const { topic } = await params;
  const config = topics.find((item) => item.slug === topic);
  if (!config) notFound();

  const articles = articlesBySection("news").filter((article) =>
    config.categories.includes(article.category),
  );

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "News", path: "/news" },
              { name: config.label, path: `/news/topic/${config.slug}` },
            ]}
          />
          <p className="eyebrow mb-3">News · {config.label}</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            {config.label}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            {config.description}
          </p>
          <nav aria-label="News topics" className="mt-7 flex flex-wrap gap-2">
            {allTopics.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                  item.href === `/news/topic/${config.slug}`
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink hover:border-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        {articles.length ? (
          <>
            <p className="meta mb-6">{articles.length} articles</p>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </>
        ) : (
          <div className="border border-line bg-white p-10 text-center">
            <p className="text-sm text-graphite">
              No {config.label.toLowerCase()} stories are published yet.{" "}
              <Link href="/news" className="underline underline-offset-4 hover:text-accent">
                Return to all news
              </Link>
              .
            </p>
          </div>
        )}
      </div>
    </>
  );
}
