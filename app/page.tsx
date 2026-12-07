import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/editorial/article-card";
import { ReviewCard } from "@/components/editorial/review-card";
import { SectionHeading } from "@/components/editorial/section-heading";
import { ScoreDial } from "@/components/editorial/score";
import { Newsletter } from "@/components/site/newsletter";
import { ArrowRight, ArrowUpRight, Check, toolIcons } from "@/components/ui/icons";
import { articles, articleHref, leadArticle } from "@/lib/content/articles";
import { categoryById } from "@/lib/content/taxonomy";
import { reviews, reviewVehicle } from "@/lib/content/reviews";
import { vehicles } from "@/lib/vehicles";
import { buildMetadata } from "@/lib/seo";
import { formatDate, formatNumber, vehicleName } from "@/lib/format";
import { tools } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "The Motoring Index — Cars. Reviews. Knowledge.",
  description:
    "Independent UK car reviews, practical buying and selling guides, and free tools for financing, running, comparing and renting a car.",
  path: "/",
  absoluteTitle: true,
});

const featuredToolSlugs = [
  "affordability-calculator",
  "running-cost-calculator",
  "savings-calculator",
  "compare",
] as const;

const toolIconMap: Record<string, keyof typeof toolIcons> = {
  "affordability-calculator": "affordability",
  "running-cost-calculator": "running",
  "savings-calculator": "savings",
  compare: "compare",
};

export default function HomePage() {
  const lead = leadArticle;
  const leadCategory = categoryById(lead.category);
  const secondary = articles
    .filter((article) => article.slug !== lead.slug)
    .slice(0, 3);
  const usedSlugs = new Set([lead.slug, ...secondary.map((a) => a.slug)]);
  const latest = articles.filter((article) => !usedSlugs.has(article.slug)).slice(0, 6);
  latest.forEach((article) => usedSlugs.add(article.slug));
  const featuredReviews = reviews.slice(0, 3);
  const homeReview = featuredReviews[0];
  const homeReviewVehicle = homeReview ? reviewVehicle(homeReview) : null;
  const guides = articles
    .filter(
      (article) =>
        !usedSlugs.has(article.slug) &&
        ["buying-advice", "ownership", "car-finance", "electric-vehicles"].includes(
          article.category,
        ),
    )
    .slice(0, 4);
  const featuredTools = tools.filter((tool) =>
    (featuredToolSlugs as readonly string[]).includes(tool.slug),
  );

  return (
    <>
      {/* Lead story */}
      <section className="shell pb-12 pt-7 sm:pt-9">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-0">
          <div className="lg:col-span-8 lg:pr-10">
            <div className="mb-4 flex items-center gap-3">
              <span className="bg-accent px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-white">
                Lead story
              </span>
              <span className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-graphite">
                {leadCategory.label}
              </span>
            </div>
            <Link href={articleHref(lead)} className="group block">
              <div className="relative aspect-[16/9] overflow-hidden bg-fog">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-editorial group-hover:scale-[1.02]"
                />
                <span className="absolute left-2 top-2 bg-paper/95 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-graphite backdrop-blur">
                  Illustrative image
                </span>
              </div>
              <h1 className="mt-6 max-w-4xl text-[2.1rem] font-semibold leading-[1.02] tracking-[-0.035em] transition-colors duration-300 group-hover:text-accent sm:text-[2.85rem] lg:text-[3.15rem]">
                {lead.title}
              </h1>
            </Link>
            <p className="mt-4 max-w-2xl font-serif text-[1.05rem] leading-relaxed text-graphite sm:text-[1.15rem]">
              {lead.standfirst}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
                By the Editorial Desk
                <span className="mx-2 opacity-50">·</span>
                {formatDate(lead.publishedAt)}
                <span className="mx-2 opacity-50">·</span>
                {lead.readingMinutes} min read
              </p>
              <Link href={articleHref(lead)} className="link-arrow ml-auto">
                Read the analysis <ArrowRight />
              </Link>
            </div>
          </div>

          <aside className="border-t border-line pt-7 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="flex items-baseline justify-between border-b border-ink/15 pb-3">
              <p className="eyebrow">Latest</p>
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite/70">
                7 December 2026
              </p>
            </div>
            <ol className="divide-y divide-line">
              {secondary.map((article, index) => (
                <li key={article.slug}>
                  <Link
                    href={articleHref(article)}
                    className="group flex gap-4 py-4 sm:py-5"
                  >
                    <span className="mt-0.5 font-mono text-[0.625rem] tabular-nums text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="meta mb-1">{categoryById(article.category).shortLabel}</p>
                      <h2 className="text-[0.98rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                        {article.title}
                      </h2>
                      <p className="mt-1.5 text-[0.6875rem] text-graphite">
                        {article.readingMinutes} min read
                      </p>
                    </div>
                  </Link>
                </li>
              ))}
            </ol>

            {homeReview && homeReviewVehicle ? (
              <div className="mt-6 border-t border-ink/15 pt-5">
                <div className="mb-3 flex items-baseline justify-between">
                  <p className="eyebrow">From the reviews desk</p>
                  <Link
                    href="/reviews"
                    className="text-[0.625rem] uppercase tracking-[0.1em] text-graphite hover:text-accent"
                  >
                    All reviews
                  </Link>
                </div>
                <Link
                  href={`/reviews/${homeReview.slug}`}
                  className="group flex items-center gap-4"
                >
                  <div className="relative h-[76px] w-[108px] shrink-0 overflow-hidden bg-fog">
                    <Image
                      src={homeReview.image}
                      alt={homeReview.imageAlt}
                      fill
                      sizes="108px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                      {vehicleName(homeReviewVehicle.manufacturer, homeReviewVehicle.model)}
                    </p>
                    <p className="mt-0.5 text-[0.6875rem] text-graphite">
                      {homeReviewVehicle.fuelType} · from £
                      {formatNumber(homeReviewVehicle.priceFrom)}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <ScoreDial score={homeReview.overall} size="sm" />
                      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
                        Research-based
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ) : null}
          </aside>
        </div>
      </section>

      {/* Latest articles */}
      <section className="shell pb-16 pt-2">
        <SectionHeading
          eyebrow="The index"
          title="Latest stories"
          description="Reviews, reporting and practical advice from across the UK car market."
          href="/news"
          linkLabel="All news"
        />
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* Featured reviews */}
      <section className="dark-section bg-ink py-16 text-paper">
        <div className="shell">
          <SectionHeading
            eyebrow="Tested by research"
            title="Featured car reviews"
            description="Consistent scores across ten categories, with the basis of every assessment stated plainly."
            href="/reviews"
            linkLabel="All reviews"
            tone="dark"
          />
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featuredReviews.map((review) => (
              <ReviewCard key={review.slug} review={review} tone="dark" />
            ))}
          </div>
          <p className="mt-10 max-w-3xl border-t border-paper/15 pt-4 text-xs leading-relaxed text-paper/40">
            Every review here is a research-based assessment drawing on manufacturer data,
            independent testing and owner evidence. None is presented as a physical road test.
            Read our{" "}
            <Link href="/about/review-methodology" className="underline underline-offset-2 hover:text-paper">
              review methodology
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Find your next car */}
      <section className="border-b border-line bg-paper-deep/60">
        <div className="shell grid gap-10 py-16 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow mb-3">Find your next car</p>
            <h2 className="max-w-xl text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[2.6rem]">
              Research it. Compare it. Afford it.
            </h2>
            <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-graphite">
              A discovery route built around decisions rather than adverts. Filter the reference
              catalogue, put shortlisted cars side by side and check the numbers before you speak
              to a dealer.
            </p>
            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {[
                {
                  label: "Car finder",
                  detail: "Filter by budget, body, fuel, seats and more",
                  href: "/tools/car-finder",
                },
                {
                  label: "Compare cars",
                  detail: "Two or three vehicles, spec by spec",
                  href: "/tools/compare",
                },
                {
                  label: "Buying guides",
                  detail: "New, used, private, dealer and first car",
                  href: "/buying-selling/buying-a-car",
                },
                {
                  label: "Budget calculators",
                  detail: "Affordability, savings and finance",
                  href: "/tools/affordability-calculator",
                },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block text-[0.98rem] font-semibold text-ink transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-graphite">{item.detail}</span>
                    </span>
                    <ArrowRight className="shrink-0 text-graphite transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/tools/car-finder" className="btn-primary mt-7">
              Open the car finder <ArrowRight />
            </Link>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden bg-fog">
              <Image
                src="/img/dealership.jpg"
                alt="Illustrative photograph of a car dealership forecourt"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <span className="absolute left-3 top-3 bg-paper/95 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-graphite backdrop-blur">
                Illustrative image
              </span>
            </div>
            <div className="absolute -bottom-6 left-4 right-4 flex flex-wrap items-end justify-between gap-4 border border-line bg-paper p-5 shadow-card sm:left-8 sm:right-auto sm:w-[300px]">
              <div>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                  Reference catalogue
                </p>
                <p className="mt-1 text-2xl font-semibold tabular-nums text-ink">
                  {vehicles.length} models
                </p>
                <p className="mt-1 text-[0.6875rem] leading-snug text-graphite">
                  Structured specifications. Not live stock or dealer pricing.
                </p>
              </div>
              <ArrowUpRight className="text-accent" />
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="shell py-16">
        <SectionHeading
          eyebrow="Motoring tools"
          title="Work out the numbers"
          description="Free calculators that show their working, use editable UK figures and store nothing."
          href="/tools"
          linkLabel="All 12 tools"
        />
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {featuredTools.map((tool, index) => {
            const Icon = toolIcons[toolIconMap[tool.slug] ?? "affordability"];
            return (
              <Link
                key={tool.slug}
                href={tool.href}
                className="group flex min-h-[240px] flex-col bg-paper p-6 transition-colors hover:bg-white"
              >
                <div className="mb-6 flex items-start justify-between">
                  <Icon className="h-6 w-6 text-ink transition-colors group-hover:text-accent" />
                  <span className="font-mono text-[0.5625rem] tabular-nums text-graphite/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-[1.0625rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                  {tool.name.replace(" calculator", "")}
                </h3>
                <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-graphite">
                  {tool.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink">
                  Open tool <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Guides and EV centre */}
      <section className="border-y border-line bg-white/60">
        <div className="shell grid gap-10 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Latest guides"
              title="Practical, not promotional"
              description="Step-by-step advice for the decisions that actually cost money."
              href="/guides"
              linkLabel="All guides"
            />
            <ol className="divide-y divide-line border-b border-line">
              {guides.map((article, index) => (
                <li key={article.slug}>
                  <Link
                    href={articleHref(article)}
                    className="group grid gap-2 py-5 sm:grid-cols-[auto_1fr_auto] sm:items-baseline sm:gap-5"
                  >
                    <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="meta mb-1">{categoryById(article.category).label}</p>
                      <h3 className="text-[1.0625rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                        {article.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[0.625rem] text-graphite">
                      {article.readingMinutes} min
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-ink p-7 text-paper sm:p-9">
            <Image
              src="/img/ev-charging.jpg"
              alt="Illustrative photograph of an electric car charging at night"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
            <span className="absolute left-3 top-3 border border-paper/20 bg-ink/70 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-paper/80 backdrop-blur">
              Illustrative image
            </span>
            <div className="relative">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-accent-light">
                Electric vehicle centre
              </p>
              <h2 className="mt-3 text-[2rem] font-semibold leading-[1.05] text-paper">
                Everything electric, minus the hype.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/65">
                Charging costs, real-world range, battery health and the questions to ask before
                buying a used EV.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                <Link href="/electric-vehicles" className="link-arrow text-paper hover:text-accent-light">
                  EV Centre <ArrowRight />
                </Link>
                <Link
                  href="/tools/ev-charging-calculator"
                  className="link-arrow text-paper hover:text-accent-light"
                >
                  Charging calculator <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="shell py-16 sm:py-20">
        <div className="grid gap-10 border border-ink/12 bg-paper-deep/50 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3">The Index, weekly</p>
            <h2 className="max-w-lg text-[1.9rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.35rem]">
              One email. The cars and numbers worth knowing.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-graphite">
              New reviews, the stories that matter and the tools that answer the question you
              were about to search for. No daily noise.
            </p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
              {["Independent", "No sponsored recommendations", "Unsubscribe anytime"].map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-[0.6875rem] text-graphite">
                  <Check className="text-accent" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <Newsletter />
        </div>
      </section>
    </>
  );
}
