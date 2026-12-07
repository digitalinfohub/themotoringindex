import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { CarFinderPageClient } from "@/components/tools/car-finder-page-client";
import { ArrowRight, Car, Check, Info } from "@/components/ui/icons";
import { buildMetadata, absoluteUrl } from "@/lib/seo";
import { vehicles } from "@/lib/vehicles";

export const metadata: Metadata = buildMetadata({
  title: "Car finder",
  description:
    "Filter a structured catalogue of current UK cars by budget, manufacturer, body type, fuel, transmission, size and seats. Free, independent and no sign-up.",
  path: "/tools/car-finder",
});

const relatedTools = [
  {
    name: "Car comparison tool",
    href: "/tools/compare",
    description: "Put two or three shortlisted cars side by side.",
  },
  {
    name: "Car affordability calculator",
    href: "/tools/affordability-calculator",
    description: "Set a monthly budget before you fall for a car.",
  },
  {
    name: "Running cost calculator",
    href: "/tools/running-cost-calculator",
    description: "Estimate the cost of keeping it on the road.",
  },
];

export default function CarFinderPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Car finder",
    description:
      "A filterable reference catalogue of current UK car models by budget, manufacturer, body type, fuel, transmission, size and seats.",
    url: absoluteUrl("/tools/car-finder"),
    applicationCategory: "ReferenceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    isAccessibleForFree: true,
    about: {
      "@type": "ItemList",
      numberOfItems: vehicles.length,
      name: "UK vehicle reference catalogue",
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="border-b border-line bg-paper-deep/50">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Tools", path: "/tools" },
              { name: "Car finder", path: "/tools/car-finder" },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper text-ink">
                  <Car className="h-5 w-5" />
                </span>
                <p className="eyebrow">Choose · Vehicle discovery</p>
              </div>
              <h1 className="max-w-3xl text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[2.75rem]">
                Car finder
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                Start with what you need rather than what the forecourt wants to sell you.
                Filter {vehicles.length} current UK models by budget, size, seats, fuel and
                body style, then compare the shortlist.
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-2 border-t border-ink/15 pt-4 text-[0.6875rem] text-graphite lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">Cost</dt>
                <dd className="mt-1 text-ink">Free, no account</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">Catalogue</dt>
                <dd className="mt-1 text-ink">{vehicles.length} models</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">Data</dt>
                <dd className="mt-1 text-ink">Nothing stored</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">Updated</dt>
                <dd className="mt-1 text-ink">7 Dec 2026</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="shell py-9 sm:py-12">
        <div className="mx-auto max-w-5xl">
          <Suspense
            fallback={
              <div
                className="h-64 border border-line bg-white/60"
                aria-label="Loading car finder"
                role="status"
              />
            }
          >
            <CarFinderPageClient />
          </Suspense>
        </div>
      </div>

      <section className="border-t border-line bg-white/60">
        <div className="shell py-12">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">How this works</p>
              <div className="prose-editorial text-[0.9375rem]">
                <p>
                  The finder filters a fixed reference catalogue of current UK models. Each car
                  has a single representative variant, with manufacturer-published
                  specifications rounded for comparison.
                </p>
                <p>
                  Filters combine: adding a manufacturer and a body type shows only cars that
                  match both. The budget slider applies to the car&apos;s indicative list price,
                  not a monthly finance payment; use the affordability calculator for that.
                </p>
                <p>
                  Results can be sorted by price, electric range, boot space or power. Selecting
                  a car takes you to its review where one exists, or offers a direct comparison
                  where it does not.
                </p>
              </div>
            </div>
            <div>
              <p className="eyebrow mb-3">What this is not</p>
              <ul className="space-y-3">
                {[
                  "It is not a marketplace: there are no listings, dealers, contact details or claims that a car is available.",
                  "Prices are indicative manufacturer list prices, not offers, used values or finance quotations.",
                  "The catalogue is a curated subset of the UK market, not every model on sale.",
                  "Insurance groups, real-world economy and delivery times are not included.",
                  "The new/used filter reflects whether a model generation is generally available used, not live stock.",
                ].map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-graphite">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-l-2 border-ink/20 pl-4 text-xs leading-relaxed text-graphite">
                Check the exact trim, price and availability with the manufacturer or a dealer.
                Specifications can change during a model year.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-2">Keep going</p>
              <h2 className="text-2xl font-semibold">Once you have a shortlist</h2>
            </div>
            <Link href="/tools" className="link-arrow hidden sm:inline-flex">
              All tools <ArrowRight />
            </Link>
          </div>
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-3">
            {relatedTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="group flex flex-col bg-paper p-5 transition-colors hover:bg-white"
              >
                <p className="text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                  {tool.name}
                </p>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-graphite">
                  {tool.description}
                </p>
                <ArrowRight className="mt-4 h-4 w-4 text-graphite transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
            {["Reference catalogue only", "No live availability", "Nothing stored"].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5 text-[0.6875rem] text-graphite">
                <Check className="text-accent" /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
