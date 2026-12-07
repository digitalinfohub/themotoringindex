import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ArrowRight } from "@/components/ui/icons";
import { articlesBySection, articleHref } from "@/lib/content/articles";
import type { CategoryId } from "@/lib/content/types";
import { categoryById } from "@/lib/content/taxonomy";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildMetadata({
  title: "Practical motoring guides",
  description:
    "Step-by-step UK guides on buying, selling, financing, running and maintaining a car — written for real decisions, not page views.",
  path: "/guides",
});

const guideTopics: { label: string; href: string; categories?: CategoryId[] }[] = [
  { label: "All guides", href: "/guides" },
  { label: "Buying advice", href: "/guides/topic/buying-advice", categories: ["buying-advice"] },
  { label: "Selling", href: "/guides/topic/selling-advice", categories: ["selling-advice"] },
  { label: "Ownership", href: "/guides/topic/ownership", categories: ["ownership"] },
  { label: "Finance", href: "/guides/topic/finance", categories: ["car-finance"] },
  { label: "Electric vehicles", href: "/guides/topic/electric-vehicles", categories: ["electric-vehicles"] },
  { label: "Technology", href: "/guides/topic/car-technology", categories: ["car-technology"] },
];

export default function GuidesPage() {
  const guides = articlesBySection("guides");
  const featured = guides.find((article) => article.category === "buying-advice") ?? guides[0];
  const rest = guides.filter((article) => article.slug !== featured?.slug);

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]} />
          <p className="eyebrow mb-3">Guides</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            What to do next, explained properly.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            Practical, UK-specific guides for the whole ownership journey — from the first
            savings target to the day you sell. No account required.
          </p>
          <nav aria-label="Guide topics" className="mt-7 flex flex-wrap gap-2">
            {guideTopics.map((topic) => (
              <Link
                key={topic.href}
                href={topic.href}
                className={`border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                  topic.href === "/guides"
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink hover:border-ink"
                }`}
              >
                {topic.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      {featured ? (
        <div className="shell py-10">
          <Link
            href={articleHref(featured)}
            className="group grid overflow-hidden border border-line bg-white lg:grid-cols-[1.1fr_1fr]"
          >
            <div className="relative aspect-[16/10] bg-fog lg:aspect-auto lg:min-h-[320px]">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-9">
              <p className="eyebrow-accent">Featured guide · {categoryById(featured.category).label}</p>
              <h2 className="mt-3 text-[1.6rem] font-semibold leading-[1.1] tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-[2rem]">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-graphite">
                {featured.standfirst}
              </p>
              <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
                {formatDate(featured.publishedAt)} · {featured.readingMinutes} min read
              </p>
              <span className="link-arrow mt-5">
                Read the guide <ArrowRight />
              </span>
            </div>
          </Link>
        </div>
      ) : null}

      <section className="shell pb-16">
        <div className="mb-8 flex items-end justify-between gap-6 border-t border-ink/20 pt-5">
          <div>
            <p className="eyebrow mb-2">The library</p>
            <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">
              All guides <span className="text-graphite">({guides.length})</span>
            </h2>
          </div>
        </div>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <ArticleCard key={article.slug} article={article} showStandfirst />
          ))}
        </div>
      </section>
    </>
  );
}
