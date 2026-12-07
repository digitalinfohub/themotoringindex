import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ArrowRight, Check } from "@/components/ui/icons";
import { articlesByCategory } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Selling a car",
  description:
    "How to sell a used car in the UK: value it from evidence, prepare it, photograph it, write an honest advert, handle viewings and transfer the paperwork safely.",
  path: "/buying-selling/selling-a-car",
});

const steps = [
  {
    title: "Find the real value",
    copy: "Compare like-for-like cars, adjust for mileage and condition, and separate a dealer's buying price from a private retail price.",
    href: "/buying-selling/valuation",
    cta: "Valuation guide",
  },
  {
    title: "Prepare and present",
    copy: "Clean, fix the obvious, gather the history and photograph it in even light. Honesty sells faster than a polished story.",
    href: "/guides/how-to-prepare-car-for-sale",
    cta: "Preparation guide",
  },
  {
    title: "Advertise and handle viewings",
    copy: "Write a complete advert, meet safely, let the buyer inspect, and never release the car before cleared funds.",
    href: "/guides/writing-a-car-advert",
    cta: "Advert guide",
  },
  {
    title: "Transfer it properly",
    copy: "V5C, finance settlement, DVLA notification and a receipt. Keep copies of everything.",
    href: "/guides/documents-needed-when-selling",
    cta: "Documents guide",
  },
];

export default function SellingACarPage() {
  const guides = articlesByCategory("selling-advice").slice(0, 9);

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Buying & Selling", path: "/buying-selling" },
              { name: "Selling a car", path: "/buying-selling/selling-a-car" },
            ]}
          />
          <p className="eyebrow mb-3">Selling a car</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            Sell it once, sell it safely.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            The best price comes from an honest advert, a clean car and a buyer who trusts you. The
            worst outcomes come from rushing the payment or the paperwork.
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
            <p className="eyebrow mb-2">The day of the sale</p>
            <p className="max-w-2xl text-sm leading-relaxed text-ink">
              Work through the selling checklist before you advertise and again before the buyer
              leaves. It includes the documents, the DVLA notification and the payment warning.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/tools/selling-checklist" className="btn-primary">
              Selling checklist <ArrowRight />
            </Link>
            <Link href="/buying-selling/valuation" className="btn-outline">
              Value my car
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {["Private sale", "Dealer sale", "Part exchange", "Cleared funds only"].map((item) => (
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
            <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Selling guides</h2>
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
