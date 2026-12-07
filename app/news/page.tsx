import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ArrowRight } from "@/components/ui/icons";
import { articlesBySection, articleHref } from "@/lib/content/articles";
import { categoryById } from "@/lib/content/taxonomy";
import { buildMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = buildMetadata({
  title: "Automotive news and analysis",
  description:
    "UK motoring news, electric vehicle developments, car technology and industry analysis — explained for buyers rather than boardrooms.",
  path: "/news",
});

const topics = [
  { label: "All news", href: "/news" },
  { label: "Electric vehicles", href: "/news/topic/electric-vehicles" },
  { label: "Technology", href: "/news/topic/technology" },
  { label: "Industry", href: "/news/topic/industry" },
  { label: "Performance", href: "/news/topic/performance" },
];

export default function NewsPage() {
  const news = articlesBySection("news");
  const lead = news[0];
  const side = news.slice(1, 4);
  const grid = news.slice(4);

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "News", path: "/news" }]} />
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3">Automotive news</p>
              <h1 className="max-w-2xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
                The stories behind the forecourt.
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                Reporting and analysis on the UK car market, electric vehicles, technology and
                the industry — always with a clear answer to what it means for buyers.
              </p>
            </div>
            <nav aria-label="News topics" className="flex flex-wrap gap-2 lg:justify-end">
              {topics.map((topic) => (
                <Link
                  key={topic.href}
                  href={topic.href}
                  className={`border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                    topic.href === "/news"
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 text-ink hover:border-ink"
                  }`}
                >
                  {topic.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {lead ? (
        <div className="shell grid gap-10 py-10 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-8 lg:pr-10">
            <Link href={articleHref(lead)} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden bg-fog">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <p className="eyebrow-accent mt-5">{categoryById(lead.category).label}</p>
              <h2 className="mt-2 max-w-3xl text-[1.9rem] font-semibold leading-[1.06] tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-[2.5rem]">
                {lead.title}
              </h2>
            </Link>
            <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
              {lead.standfirst}
            </p>
            <p className="mt-4 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
              {formatDate(lead.publishedAt)} · {lead.readingMinutes} min read
            </p>
          </div>
          <aside className="border-t border-line pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="eyebrow mb-1 border-b border-ink/15 pb-3">Also in the news</p>
            <ol className="divide-y divide-line">
              {side.map((article) => (
                <li key={article.slug}>
                  <Link href={articleHref(article)} className="group block py-4">
                    <p className="meta mb-1">{categoryById(article.category).shortLabel}</p>
                    <h3 className="text-[0.98rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-[0.6875rem] text-graphite">
                      {formatDate(article.publishedAt)}
                    </p>
                  </Link>
                </li>
              ))}
            </ol>
            <Link href="/news/topic/industry" className="link-arrow mt-5">
              Industry analysis <ArrowRight />
            </Link>
          </aside>
        </div>
      ) : null}

      {grid.length ? (
        <section className="shell pb-16">
          <div className="mb-8 flex items-end justify-between gap-6 border-t border-ink/20 pt-5">
            <div>
              <p className="eyebrow mb-2">More reporting</p>
              <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Latest headlines</h2>
            </div>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      ) : null}
    </>
  );
}
