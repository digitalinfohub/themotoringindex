import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { Markdown } from "@/components/editorial/markdown";
import { ReviewCard } from "@/components/editorial/review-card";
import { ScoreBar, ScoreDial, VerdictBadge } from "@/components/editorial/score";
import { JsonLd } from "@/components/seo/json-ld";
import { ArrowRight, Info } from "@/components/ui/icons";
import { authorById } from "@/lib/content/taxonomy";
import {
  getReview,
  relatedReviews,
  reviewVehicle,
  reviews,
  scoreLabels,
  verdictLabel,
} from "@/lib/content/reviews";
import { manufacturerSlug } from "@/lib/vehicles";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import { breadcrumbSchema, reviewMetadata, reviewSchema } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return reviews.map((review) => ({ slug: review.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const review = getReview(slug);
  if (!review) return {};
  return reviewMetadata(review);
}

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const review = getReview(slug);
  if (!review) notFound();

  const vehicle = reviewVehicle(review);
  const author = authorById(review.author);
  const related = relatedReviews(review, 3);
  const specs = vehicle
    ? [
        { label: "Price from", value: formatCurrency(vehicle.priceFrom) },
        { label: "Fuel", value: vehicle.fuelType },
        { label: "Body", value: vehicle.bodyType },
        { label: "Power", value: `${vehicle.powerHp} hp` },
        { label: "0–62 mph", value: vehicle.zeroTo62 ? `${vehicle.zeroTo62.toFixed(1)} s` : "—" },
        {
          label: vehicle.fuelType === "Electric" ? "Range" : "Economy",
          value:
            vehicle.fuelType === "Electric"
              ? vehicle.rangeMiles
                ? `${formatNumber(vehicle.rangeMiles)} mi`
                : "—"
              : vehicle.economyMpg
                ? `${vehicle.economyMpg.toFixed(1)} mpg`
                : "—",
        },
      ]
    : [];

  return (
    <>
      <JsonLd
        data={[
          reviewSchema(review),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
            ...(vehicle
              ? [
                  {
                    name: vehicle.manufacturer,
                    path: `/reviews/manufacturers/${manufacturerSlug(vehicle.manufacturer)}`,
                  },
                ]
              : []),
            { name: review.title, path: `/reviews/${review.slug}` },
          ]),
        ]}
      />
      <article>
        <header className="shell pb-8 pt-8 sm:pt-10">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Reviews", path: "/reviews" },
              ...(vehicle
                ? [
                    {
                      name: vehicle.manufacturer,
                      path: `/reviews/manufacturers/${manufacturerSlug(vehicle.manufacturer)}`,
                    },
                  ]
                : []),
            ]}
          />
          <div className="max-w-4xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="eyebrow-accent">Car review</span>
              <VerdictBadge label={review.basis} />
              {vehicle ? <span className="tag">{vehicle.year}</span> : null}
            </div>
            <h1 className="text-[2.1rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-[2.95rem]">
              {review.title}
            </h1>
            <p className="mt-5 max-w-3xl font-serif text-[1.15rem] leading-relaxed text-graphite sm:text-[1.3rem]">
              {review.standfirst}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-4">
              <p className="text-xs font-medium text-ink">{author.name}</p>
              <span className="hidden h-5 w-px bg-line sm:block" aria-hidden />
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
                {formatDate(review.publishedAt)}
                {review.updatedAt ? ` · Updated ${formatDate(review.updatedAt)}` : ""}
              </p>
              <span className="hidden h-5 w-px bg-line sm:block" aria-hidden />
              <Link
                href="/about/review-methodology"
                className="inline-flex items-center gap-1.5 text-[0.6875rem] text-graphite underline decoration-line underline-offset-4 hover:text-accent"
              >
                <Info className="h-3.5 w-3.5" /> How we review
              </Link>
            </div>
          </div>
        </header>

        <div className="shell">
          <div className="relative aspect-[16/9] overflow-hidden bg-fog sm:aspect-[2/1]">
            <Image
              src={review.image}
              alt={review.imageAlt}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-0 right-0 flex items-center gap-4 bg-ink/95 px-5 py-4 text-paper backdrop-blur sm:gap-5 sm:px-6 sm:py-5">
              <ScoreDial score={review.overall} size="lg" tone="dark" />
              <div>
                <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/50">
                  Overall score
                </p>
                <p className="mt-1 text-sm font-medium text-paper">{verdictLabel(review.overall)}</p>
                <p className="mt-0.5 text-[0.6875rem] text-paper/45">out of 10</p>
              </div>
            </div>
          </div>
          <p className="mt-2 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
            {review.imageAlt} · Illustrative photography
          </p>
        </div>

        {specs.length ? (
          <div className="shell mt-8">
            <dl className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
              {specs.map((spec) => (
                <div key={spec.label} className="bg-paper p-4">
                  <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 text-[0.9375rem] font-medium tabular-nums text-ink">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">
              Manufacturer-published figures, rounded. The reference catalogue is not dealer stock
              or live pricing; verify the exact variant with the manufacturer.
            </p>
          </div>
        ) : null}

        <div className="shell grid gap-12 py-10 lg:grid-cols-[minmax(0,720px)_minmax(260px,300px)] lg:justify-center lg:gap-16">
          <div className="min-w-0">
            <div className="mb-9 grid gap-6 border-y border-ink/15 bg-white/60 p-5 sm:grid-cols-2 sm:p-6">
              <div>
                <p className="eyebrow mb-3 text-[#1F4D3A]">What we like</p>
                <ul className="space-y-2">
                  {review.pros.map((pro) => (
                    <li key={pro} className="flex gap-2 text-sm leading-relaxed text-ink/85">
                      <span className="mt-[0.45rem] block h-1.5 w-1.5 shrink-0 bg-[#1F4D3A]" aria-hidden />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sm:border-l sm:border-line sm:pl-6">
                <p className="eyebrow mb-3 text-accent-deep">What to consider</p>
                <ul className="space-y-2">
                  {review.cons.map((con) => (
                    <li key={con} className="flex gap-2 text-sm leading-relaxed text-ink/85">
                      <span className="mt-[0.45rem] block h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Markdown content={review.body} className="max-w-prose" />

            <div className="mt-10 border-t border-ink/20 pt-6">
              <p className="eyebrow mb-3">The verdict</p>
              <p className="font-serif text-[1.25rem] leading-relaxed text-ink sm:text-[1.35rem]">
                {review.verdict}
              </p>
              {vehicle ? (
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/tools/compare?cars=${vehicle.id}`}
                    className="btn-primary"
                  >
                    Compare this car <ArrowRight />
                  </Link>
                  <Link
                    href={`/reviews/manufacturers/${manufacturerSlug(vehicle.manufacturer)}`}
                    className="btn-outline"
                  >
                    More {vehicle.manufacturer} reviews
                  </Link>
                </div>
              ) : null}
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
              <div className="max-w-md">
                <p className="eyebrow mb-2">Assessed by</p>
                <p className="text-sm font-semibold text-ink">{author.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-graphite">{author.bio}</p>
              </div>
              <p className="max-w-xs text-[0.6875rem] leading-relaxed text-graphite">
                This review is a research-based assessment. It is not a claim of a physical road
                test. Scores reflect our editorial judgement against the criteria in our{" "}
                <Link href="/about/review-methodology" className="underline underline-offset-2 hover:text-accent">
                  methodology
                </Link>
                .
              </p>
            </div>

            {review.sources?.length ? (
              <section className="mt-8 border-t border-line pt-5">
                <h2 className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-graphite">
                  Sources
                </h2>
                <ul className="mt-2 space-y-1.5">
                  {review.sources.map((source) => (
                    <li key={source.label} className="text-sm text-graphite">
                      {source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-line underline-offset-4 hover:text-accent"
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
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-white p-5">
              <div className="mb-4 flex items-baseline justify-between">
                <p className="eyebrow">Scores</p>
                <span className="font-mono text-sm tabular-nums text-ink">
                  {review.overall.toFixed(1)} / 10
                </span>
              </div>
              <div className="space-y-3">
                {scoreLabels.map(({ key, label }) => (
                  <ScoreBar key={key} label={label} score={review.scores[key]} />
                ))}
              </div>
            </div>

            <div className="border border-line bg-paper-deep/60 p-5">
              <p className="eyebrow mb-3">Best for</p>
              <ul className="space-y-1.5">
                {review.bestFor.map((item) => (
                  <li key={item} className="text-sm text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {vehicle ? (
              <div className="border border-line bg-white p-5">
                <p className="eyebrow mb-2">Key facts</p>
                <dl className="space-y-2 text-sm">
                  {[
                    ["Variant", vehicle.variant],
                    ["Transmission", vehicle.transmission],
                    ["Seats", String(vehicle.seats)],
                    ["Boot", `${formatNumber(vehicle.bootLitres)} litres`],
                    ["Warranty", `${vehicle.warrantyYears} yr / ${formatNumber(vehicle.warrantyMiles)} mi`],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3 border-b border-line/70 pb-2">
                      <dt className="text-graphite">{label}</dt>
                      <dd className="text-right text-ink">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            <div className="border border-ink/15 bg-ink p-5 text-paper">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/45">
                Before you buy
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">
                Check insurance, finance and running costs for the exact car and your own
                circumstances.
              </p>
              <Link
                href="/tools/running-cost-calculator"
                className="link-arrow mt-4 text-paper hover:text-accent-light"
              >
                Running costs <ArrowRight />
              </Link>
            </div>
          </aside>
        </div>

        <section className="border-t border-line bg-white/50">
          <div className="shell py-12">
            <div className="mb-7 flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-2">Related reviews</p>
                <h2 className="text-2xl font-semibold">Alternatives to consider</h2>
              </div>
              <Link href="/reviews" className="link-arrow hidden sm:inline-flex">
                All reviews <ArrowRight />
              </Link>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ReviewCard key={item.slug} review={item} />
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
