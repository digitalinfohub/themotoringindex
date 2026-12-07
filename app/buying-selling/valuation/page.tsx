import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { ValuationEstimator } from "@/components/tools/valuation-estimator";
import { ArrowRight, Check, Info, TrendDown } from "@/components/ui/icons";
import { absoluteUrl, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Vehicle valuation: an indicative guide",
  description:
    "Get an indicative used-car value range from a transparent, UK-specific model. No live prices and no invented market data — just guidance, assumptions and what affects a real valuation.",
  path: "/buying-selling/valuation",
});

const factors = [
  {
    title: "Service history and paperwork",
    detail:
      "A fully stamped service book, MOT history and receipts for work done are worth more than a verbal assurance. Gaps raise questions.",
  },
  {
    title: "Condition and damage",
    detail:
      "Paintwork, alloy damage, kerbed wheels, interior wear and warning lights all affect what a buyer will pay. A professional inspection is more reliable than a glance.",
  },
  {
    title: "Mileage and use",
    detail:
      "Lower mileage helps, but not endlessly: a car that has sat unused can bring its own problems. Consistent, documented use is easier to value.",
  },
  {
    title: "Specification and options",
    detail:
      "Trim level, colour, wheels, technology packs and tow bars all move the price. Options rarely add their original cost to a used value.",
  },
  {
    title: "Market and location",
    detail:
      "Local demand, fuel prices, insurance costs and the time of year all matter. Two identical cars can sell for different amounts a month apart.",
  },
  {
    title: "History and provenance",
    detail:
      "Outstanding finance, write-off categories, mileage discrepancies and import history can reduce a value sharply — or make a car unsaleable to some buyers.",
  },
];

const relatedGuides = [
  {
    title: "How to value your used car",
    href: "/guides/how-to-value-your-used-car",
    detail: "Research comparable cars instead of guessing.",
  },
  {
    title: "How to sell your car privately",
    href: "/guides/how-to-sell-your-car-privately",
    detail: "The full process, from advert to DVLA notification.",
  },
  {
    title: "Car selling checklist",
    href: "/tools/selling-checklist",
    detail: "Documents, photos and paperwork in one place.",
  },
];

export default function ValuationPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Vehicle valuation guide",
    description:
      "An indicative used-car value range modelled from a UK vehicle reference catalogue, with explicit assumptions and no live pricing.",
    url: absoluteUrl("/buying-selling/valuation"),
    applicationCategory: "ReferenceApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    isAccessibleForFree: true,
  };

  return (
    <>
      <JsonLd data={schema} />
      <section className="border-b border-line bg-paper-deep/50">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Buying & Selling", path: "/buying-selling" },
              { name: "Vehicle valuation", path: "/buying-selling/valuation" },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper text-ink">
                  <TrendDown className="h-5 w-5" />
                </span>
                <p className="eyebrow">Buying & Selling · Valuation guidance</p>
              </div>
              <h1 className="max-w-3xl text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[2.75rem]">
                Vehicle valuation
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                A transparent, indicative value range for a used car, built from the reference
                catalogue. It is a starting point for research — not a live market price, an
                offer or a professional valuation.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 border border-accent/25 bg-accent/[0.06] px-3 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-accent-deep">
                <Info className="h-3.5 w-3.5" /> Guidance only · No live valuation API connected
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-2 border-t border-ink/15 pt-4 text-[0.6875rem] text-graphite lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">Cost</dt>
                <dd className="mt-1 text-ink">Free, no account</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">Basis</dt>
                <dd className="mt-1 text-ink">Modelled guide</dd>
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
          <ValuationEstimator />
        </div>
      </div>

      <section className="border-t border-line bg-white/60">
        <div className="shell py-12">
          <div className="mx-auto max-w-5xl">
            <p className="eyebrow mb-3">What affects a real valuation</p>
            <h2 className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
              Six things a model cannot see.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-graphite">
              A guide range assumes a typical car in typical condition. Your car is not typical.
              These are the factors a buyer, dealer or professional valuer will look at.
            </p>
            <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {factors.map((factor) => (
                <div key={factor.title} className="bg-paper p-5">
                  <p className="text-sm font-semibold text-ink">{factor.title}</p>
                  <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-graphite">
                    {factor.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-xs leading-relaxed text-graphite">
              The Motoring Index does not buy cars and does not act as a valuer, broker or lender.
              Where a third-party valuation service is connected in future, its figures will be
              labelled and dated separately from this model.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-12">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="text-2xl font-semibold">Why we show a range</h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-graphite">
                <p>
                  A single &ldquo;your car is worth £X&rdquo; figure implies a precision that
                  does not exist without live trade data, local demand and a physical inspection.
                  A range is more honest, and more useful: it tells you what to research, not
                  what to accept.
                </p>
                <p>
                  The model starts from the reference variant&apos;s indicative list price,
                  applies a retention curve, adjusts for age-related mileage and condition, then
                  widens the result by roughly 10%. If the fuel or transmission you selected
                  differs from the catalogue variant, the range widens further.
                </p>
                <p>
                  Compare the result with several real adverts for the same model, year,
                  mileage and specification. Ask what they actually sold for, not just what they
                  were advertised at. Our{" "}
                  <Link
                    href="/guides/how-to-value-your-used-car"
                    className="underline decoration-line underline-offset-4 hover:text-accent"
                  >
                    valuation guide
                  </Link>{" "}
                  explains the process step by step.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/buying-selling/selling-a-car" className="btn-primary">
                  Selling a car <ArrowRight />
                </Link>
                <Link href="/tools/inspection-checklist" className="btn-outline">
                  Inspection checklist
                </Link>
              </div>
            </div>
            <div className="border border-line bg-paper-deep/50 p-6">
              <p className="eyebrow mb-3">Use it with</p>
              <div className="divide-y divide-line">
                {relatedGuides.map((guide) => (
                  <Link key={guide.href} href={guide.href} className="group block py-3">
                    <p className="text-sm font-medium text-ink transition-colors group-hover:text-accent">
                      {guide.title}
                    </p>
                    <p className="mt-0.5 text-xs text-graphite">{guide.detail}</p>
                  </Link>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4">
                {["No invented live prices", "No account needed"].map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5 text-[0.6875rem] text-graphite">
                    <Check className="text-accent" /> {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
