import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content/types";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { Markdown } from "@/components/editorial/markdown";
import { Newsletter } from "@/components/site/newsletter";
import { JsonLd } from "@/components/seo/json-ld";
import { ArrowRight, Info } from "@/components/ui/icons";
import { articleCategoryLabel, articleHref, relatedArticlesFor } from "@/lib/content/articles";
import { authorById, categoryById } from "@/lib/content/taxonomy";
import { extractHeadings } from "@/lib/markdown";
import { formatDate } from "@/lib/format";
import { articleMetadata, articleSchema, breadcrumbSchema } from "@/lib/seo";

const sectionLabel: Record<Article["section"], string> = {
  news: "News",
  guides: "Guides",
};

const toolByCategory: Record<
  string,
  { label: string; href: string; description: string }
> = {
  "car-finance": {
    label: "Car finance calculator",
    href: "/tools/finance-calculator",
    description: "Model monthly repayments and the total cost of borrowing.",
  },
  "buying-advice": {
    label: "Car affordability calculator",
    href: "/tools/affordability-calculator",
    description: "Find an indicative monthly budget before you shop.",
  },
  "selling-advice": {
    label: "Car selling checklist",
    href: "/tools/selling-checklist",
    description: "Work through the documents, photos and paperwork.",
  },
  "electric-vehicles": {
    label: "EV charging calculator",
    href: "/tools/ev-charging-calculator",
    description: "Compare home and public charging costs.",
  },
  ownership: {
    label: "Running cost calculator",
    href: "/tools/running-cost-calculator",
    description: "Add up the annual cost of keeping a car on the road.",
  },
  "car-technology": {
    label: "Compare cars",
    href: "/tools/compare",
    description: "Put technology and specifications side by side.",
  },
  "automotive-news": {
    label: "Car finder",
    href: "/tools/car-finder",
    description: "Filter the reference catalogue by budget and use case.",
  },
  "industry-insights": {
    label: "Depreciation estimator",
    href: "/tools/depreciation-calculator",
    description: "Understand how much value a car may lose.",
  },
  "performance-cars": {
    label: "Compare cars",
    href: "/tools/compare",
    description: "Specifications and performance, side by side.",
  },
  "car-reviews": {
    label: "All car reviews",
    href: "/reviews",
    description: "Consistent scores across ten categories.",
  },
};

export function ArticleView({ article }: { article: Article }) {
  const category = categoryById(article.category);
  const author = authorById(article.author);
  const headings = extractHeadings(article.body);
  const related = relatedArticlesFor(article, 3);
  const promo = toolByCategory[article.category] ?? toolByCategory["buying-advice"];
  const path = articleHref(article);

  return (
    <>
      <JsonLd
        data={[
          articleSchema(article),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            {
              name: sectionLabel[article.section],
              path: article.section === "news" ? "/news" : "/guides",
            },
            { name: category.label, path: category.href },
            { name: article.title, path },
          ]),
        ]}
      />
      <article>
        <header className="shell pb-8 pt-8 sm:pt-10">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              {
                name: sectionLabel[article.section],
                path: article.section === "news" ? "/news" : "/guides",
              },
              { name: category.label, path: category.href },
            ]}
          />
          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <Link href={category.href} className="eyebrow-accent hover:underline">
                {articleCategoryLabel(article)}
              </Link>
              {article.tags.includes("electric") || article.category === "electric-vehicles" ? (
                <span className="tag">Electric</span>
              ) : null}
            </div>
            <h1 className="text-[2.15rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-[3rem] lg:text-[3.35rem]">
              {article.title}
            </h1>
            <p className="mt-5 max-w-3xl font-serif text-[1.15rem] leading-relaxed text-graphite sm:text-[1.3rem]">
              {article.standfirst}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-mono text-[0.625rem] uppercase text-paper"
                  aria-hidden="true"
                >
                  {author.name.replace("The Motoring Index ", "").slice(0, 2)}
                </span>
                <div>
                  <p className="text-xs font-medium text-ink">{author.name}</p>
                  <p className="text-[0.625rem] uppercase tracking-[0.08em] text-graphite">
                    {author.role}
                  </p>
                </div>
              </div>
              <span className="hidden h-6 w-px bg-line sm:block" aria-hidden />
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
                {formatDate(article.publishedAt)}
                {article.updatedAt ? ` · Updated ${formatDate(article.updatedAt)}` : ""}
                <span className="mx-2 opacity-50">·</span>
                {article.readingMinutes} min read
              </p>
            </div>
          </div>
        </header>

        <figure className="shell">
          <div className="relative aspect-[16/9] overflow-hidden bg-fog sm:aspect-[2/1]">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-2 flex flex-wrap justify-between gap-2 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
            <span>{article.imageAlt}</span>
            <span>{article.imageCredit ?? "Illustrative photography"}</span>
          </figcaption>
        </figure>

        <div className="shell grid gap-12 py-10 lg:grid-cols-[minmax(0,720px)_minmax(250px,290px)] lg:justify-center lg:gap-16">
          <div className="min-w-0">
            {article.takeaways?.length ? (
              <div className="mb-9 border-y border-ink/15 bg-white/60 p-5 sm:p-6">
                <p className="eyebrow mb-3">Key takeaways</p>
                <ul className="space-y-2.5">
                  {article.takeaways.map((takeaway) => (
                    <li key={takeaway} className="flex gap-2.5 text-sm leading-relaxed text-ink/85">
                      <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Markdown content={article.body} className="max-w-prose" />

            {article.sources?.length ? (
              <section className="mt-12 border-t border-line pt-6" aria-labelledby="sources">
                <h2 id="sources" className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-graphite">
                  Sources and further reading
                </h2>
                <ul className="mt-3 space-y-2">
                  {article.sources.map((source) => (
                    <li key={source.label} className="text-sm text-graphite">
                      {source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
                        >
                          {source.label}
                        </a>
                      ) : (
                        source.label
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {article.disclaimer ? (
              <div className="mt-8 flex gap-3 border border-line bg-white/60 p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-xs leading-relaxed text-graphite">{article.disclaimer}</p>
              </div>
            ) : null}

            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-md">
                <p className="eyebrow mb-2">Written by</p>
                <p className="text-sm font-semibold text-ink">{author.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-graphite">{author.bio}</p>
              </div>
              <Link href="/about/editorial-standards" className="link-arrow shrink-0">
                Editorial standards <ArrowRight />
              </Link>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            {headings.length > 2 ? (
              <div className="border-t border-ink/20 pt-4">
                <p className="eyebrow mb-3">In this article</p>
                <nav aria-label="Table of contents">
                  <ol className="space-y-2">
                    {headings
                      .filter((heading) => heading.level === 2)
                      .map((heading) => (
                        <li key={heading.id}>
                          <a
                            href={`#${heading.id}`}
                            className="block text-[0.8125rem] leading-snug text-graphite transition-colors hover:text-accent"
                          >
                            {heading.label}
                          </a>
                        </li>
                      ))}
                  </ol>
                </nav>
              </div>
            ) : null}

            <div className="mt-6 border border-line bg-white p-5">
              <p className="eyebrow mb-2">Put it into practice</p>
              <Link href={promo.href} className="group block">
                <p className="text-[0.95rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                  {promo.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-graphite">
                  {promo.description}
                </p>
                <span className="link-arrow mt-3 text-[0.625rem]">
                  Open tool <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              <p className="eyebrow mb-2">The Index, weekly</p>
              <p className="text-xs leading-relaxed text-graphite">
                New reviews, guides and tools. No noise.
              </p>
              <Link href="#newsletter" className="link-arrow mt-2 text-[0.625rem]">
                Subscribe <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        <section className="border-t border-line bg-white/50">
          <div className="shell py-12">
            <div className="mb-7 flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-2">Related reading</p>
                <h2 className="text-2xl font-semibold">Keep going</h2>
              </div>
              <Link href={article.section === "news" ? "/news" : "/guides"} className="link-arrow hidden sm:inline-flex">
                More {article.section === "news" ? "news" : "guides"} <ArrowRight />
              </Link>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} variant="standard" />
              ))}
            </div>
          </div>
        </section>

        <section id="newsletter" className="shell py-14">
          <div className="mx-auto max-w-2xl border border-line bg-paper-deep/50 p-6 sm:p-8">
            <p className="eyebrow mb-2">The Index, weekly</p>
            <h2 className="text-2xl font-semibold">The useful version of car news.</h2>
            <p className="mt-2 text-sm text-graphite">
              One email a week: reviews, buying advice and the tools worth using.
            </p>
            <div className="mt-5">
              <Newsletter />
            </div>
          </div>
        </section>
      </article>
    </>
  );
}

export function articleMetaFor(article: Article) {
  return articleMetadata(article);
}
