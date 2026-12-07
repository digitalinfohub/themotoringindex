import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { Newsletter } from "@/components/site/newsletter";
import { ArrowRight, Check } from "@/components/ui/icons";
import { getArticle } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "First car guide",
  description:
    "A first-car plan for UK drivers: save a realistic deposit, budget for insurance and running costs, choose a safe used car and avoid the common first-purchase mistakes.",
  path: "/buying-selling/first-car",
});

const coreGuides = [
  "best-affordable-first-cars-uk",
  "how-much-should-you-spend-on-your-first-car",
  "how-much-to-save-before-buying-first-car",
  "how-to-choose-your-first-car",
  "car-insurance-costs-explained",
  "how-to-buy-a-used-car-safely",
];

export default function FirstCarPage() {
  const guides = coreGuides
    .map((slug) => getArticle(slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell grid gap-8 py-8 sm:py-11 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs
              items={[
                { name: "Home", path: "/" },
                { name: "Buying & Selling", path: "/buying-selling" },
                { name: "First car", path: "/buying-selling/first-car" },
              ]}
            />
            <p className="eyebrow mb-3">First car guide</p>
            <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
              The car is the cheap part.
            </h1>
            <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
              Insurance, tax, fuel, tyres and the first unexpected repair arrive after the keys. A
              good first-car plan starts with the whole year, not the sticker price.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/tools/affordability-calculator" className="btn-primary">
                Work out a budget <ArrowRight />
              </Link>
              <Link href="/tools/savings-calculator" className="btn-outline">
                Plan the savings
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-fog">
            <Image
              src="/img/first-car.jpg"
              alt="Illustrative photograph of a small hatchback on a residential street"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <div className="shell grid gap-10 py-12 lg:grid-cols-[1fr_320px]">
        <div>
          <p className="eyebrow mb-4">Start here</p>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {guides.slice(0, 4).map((article) => (
              <ArticleCard key={article.slug} article={article} variant="compact" />
            ))}
          </div>

          <div className="mt-12 border border-line bg-white p-6 sm:p-8">
            <p className="eyebrow mb-3">The order that works</p>
            <ol className="space-y-4">
              {[
                "Save an emergency fund first, then a car deposit. Keep at least £500 back for the first repair.",
                "Get insurance quotes on specific cars before you buy. The difference between two similar cars can be hundreds of pounds.",
                "Set a total monthly ceiling: finance (if any) + insurance + tax + fuel + a servicing allowance.",
                "Shortlist cars that are cheap to insure, cheap to run and easy to inspect. Style is the last filter.",
                "Use the 40-point inspection checklist and check the MOT history before you view.",
              ].map((item, index) => (
                <li key={item} className="flex gap-4">
                  <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-relaxed text-ink/85">{item}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {guides.slice(4).map((article) => (
              <ArticleCard key={article.slug} article={article} variant="compact" />
            ))}
          </div>
        </div>

        <aside className="space-y-6">
          <div className="border border-line bg-ink p-6 text-paper">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/45">
              First-car toolkit
            </p>
            <ul className="mt-4 divide-y divide-paper/10">
              {[
                { label: "Affordability calculator", href: "/tools/affordability-calculator" },
                { label: "Savings calculator", href: "/tools/savings-calculator" },
                { label: "Running cost calculator", href: "/tools/running-cost-calculator" },
                { label: "Car finder", href: "/tools/car-finder" },
                { label: "Inspection checklist", href: "/tools/inspection-checklist" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center justify-between gap-3 py-3 text-sm text-paper/85 hover:text-paper">
                    {link.label}
                    <ArrowRight className="text-paper/40 transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="border border-line bg-white p-6">
            <p className="eyebrow mb-3">Remember</p>
            <ul className="space-y-2.5">
              {[
                "A cheap car with a high insurance group is not cheap.",
                "Never buy without seeing the V5C and the MOT history.",
                "Do not spend the whole budget on the car.",
                "Get a quote for the exact registration, not the model.",
              ].map((item) => (
                <li key={item} className="flex gap-2 text-xs leading-relaxed text-graphite">
                  <Check className="mt-0.5 shrink-0 text-accent" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="shell pb-16">
        <div className="mx-auto max-w-2xl border border-line bg-paper-deep/50 p-6 sm:p-8">
          <p className="eyebrow mb-2">The Index, weekly</p>
          <h2 className="text-2xl font-semibold">Useful car advice, once a week.</h2>
          <div className="mt-4">
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}
