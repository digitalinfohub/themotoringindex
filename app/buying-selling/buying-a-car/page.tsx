import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ArrowRight, Check } from "@/components/ui/icons";
import { articlesByCategory } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Buying a car",
  description:
    "A complete UK car buying path: set a budget, choose the right car, check its history, inspect it and negotiate. Free guides and checklists.",
  path: "/buying-selling/buying-a-car",
});

const steps = [
  {
    title: "Set the real budget",
    copy: "Include insurance, tax, fuel and the first service — not just the deposit and the monthly payment.",
    href: "/tools/affordability-calculator",
    cta: "Affordability calculator",
  },
  {
    title: "Shortlist the right cars",
    copy: "Filter by size, fuel, seats and budget, then compare the specific variants rather than the badges.",
    href: "/tools/car-finder",
    cta: "Car finder",
  },
  {
    title: "Check the car, not the advert",
    copy: "History, MOT record, mileage, finance and a 40-point physical inspection before any money moves.",
    href: "/tools/inspection-checklist",
    cta: "Inspection checklist",
  },
  {
    title: "Negotiate and document",
    copy: "Know the market, question add-ons, get the agreement in writing and keep the receipts.",
    href: "/guides/how-to-negotiate-a-car-price",
    cta: "Negotiation guide",
  },
];

export default function BuyingACarPage() {
  const guides = articlesByCategory("buying-advice").slice(0, 9);

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Buying & Selling", path: "/buying-selling" },
              { name: "Buying a car", path: "/buying-selling/buying-a-car" },
            ]}
          />
          <p className="eyebrow mb-3">Buying a car</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            A buying process you can explain later.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            Four decisions do most of the work: what you can afford, what you need, whether the
            specific car is sound, and what you sign. Everything else is detail.
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-14">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="flex flex-col bg-paper p-6">
              <p className="font-mono text-[0.625rem] tabular-nums text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-4 text-[1.0625rem] font-semibold leading-snug">{step.title}</h2>
              <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-graphite">{step.copy}</p>
              <Link href={step.href} className="link-arrow mt-4 text-[0.625rem]">
                {step.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 border border-line bg-white p-5 sm:p-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow mb-2">Before any viewing</p>
            <p className="max-w-2xl text-sm leading-relaxed text-ink">
              Take the checklist. It covers the 40 points most likely to cost you money, and stores
              your progress in this browser so you can finish the inspection later.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/tools/inspection-checklist" className="btn-primary">
              Inspection checklist <ArrowRight />
            </Link>
            <Link href="/buying-selling/checklists" className="btn-outline">
              All checklists
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {["New and used", "Private and dealer", "Finance and cash", "EV and petrol"].map((item) => (
            <p key={item} className="flex items-center gap-1.5 text-[0.6875rem] text-graphite">
              <Check className="text-accent" /> {item}
            </p>
          ))}
        </div>
      </div>

      <section className="border-t border-line bg-white/60">
        <div className="shell py-14">
          <div className="mb-8 border-t border-ink/20 pt-5">
            <p className="eyebrow mb-2">The library</p>
            <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Buying guides</h2>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
