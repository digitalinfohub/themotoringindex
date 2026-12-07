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
  extraTags?: string[];
};

const topics: TopicConfig[] = [
  {
    slug: "buying-advice",
    label: "Buying advice",
    description:
      "How to choose, check, negotiate and buy a car without paying for someone else's mistake.",
    categories: ["buying-advice"],
  },
  {
    slug: "selling-advice",
    label: "Selling advice",
    description:
      "Prepare, price, photograph and sell a used car — privately or through a dealer.",
    categories: ["selling-advice"],
  },
  {
    slug: "ownership",
    label: "Ownership",
    description:
      "Insurance, servicing, MOTs, tyres and the real cost of keeping a car on the road.",
    categories: ["ownership"],
  },
  {
    slug: "maintenance",
    label: "Maintenance",
    description:
      "The checks and habits that keep a car safe, legal and cheaper to run.",
    categories: ["ownership"],
    extraTags: ["maintenance", "servicing", "mot", "tyres", "safety", "winter"],
  },
  {
    slug: "finance",
    label: "Car finance",
    description:
      "Loans, PCP, hire purchase, savings and the total cost of borrowing, explained clearly.",
    categories: ["car-finance"],
  },
  {
    slug: "electric-vehicles",
    label: "Electric vehicles",
    description:
      "Charging, range, batteries and buying an electric car in the UK.",
    categories: ["electric-vehicles"],
  },
  {
    slug: "car-technology",
    label: "Car technology",
    description:
      "Infotainment, driver assistance, software and connected cars, without the hype.",
    categories: ["car-technology"],
  },
];

const allTopics = [
  { label: "All guides", href: "/guides" },
  ...topics.map((topic) => ({ label: topic.label, href: `/guides/topic/${topic.slug}` })),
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
    title: `${config.label} guides`,
    description: config.description,
    path: `/guides/topic/${topic}`,
  });
}

export default async function GuideTopicPage({ params }: Props) {
  const { topic } = await params;
  const config = topics.find((item) => item.slug === topic);
  if (!config) notFound();

  const guides = articlesBySection("guides");
  const filtered =
    config.slug === "maintenance"
      ? guides.filter(
          (article) =>
            config.categories.includes(article.category) ||
            article.tags.some((tag) => (config.extraTags ?? []).some((extra) => tag.includes(extra))),
        )
      : guides.filter((article) => config.categories.includes(article.category));

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: config.label, path: `/guides/topic/${config.slug}` },
            ]}
          />
          <p className="eyebrow mb-3">Guides · {config.label}</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            {config.label}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            {config.description}
          </p>
          <nav aria-label="Guide topics" className="mt-7 flex flex-wrap gap-2">
            {allTopics.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                  item.href === `/guides/topic/${config.slug}`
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
        <p className="meta mb-6">{filtered.length} guides</p>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </>
  );
}
