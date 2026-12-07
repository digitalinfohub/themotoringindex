import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { SectionHeading } from "@/components/editorial/section-heading";
import { ArrowRight, Check } from "@/components/ui/icons";
import { articles, articleHref } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Buying & selling centre",
  description:
    "Independent UK car buying and selling help: checklists, valuation guidance, negotiation, paperwork, finance and safety. No dealer stock and no sales calls.",
  path: "/buying-selling",
});

const buyingLinks = [
  { label: "Buying a new car", href: "/buying-selling/buying-a-car" },
  { label: "Buying a used car safely", href: "/guides/how-to-buy-a-used-car-safely" },
  { label: "Buying privately", href: "/guides/buying-privately" },
  { label: "Buying from a dealership", href: "/guides/buying-from-a-dealership" },
  { label: "Choosing your first car", href: "/buying-selling/first-car" },
];

const sellingLinks = [
  { label: "How to sell your car", href: "/buying-selling/selling-a-car" },
  { label: "Preparing for sale", href: "/guides/how-to-prepare-car-for-sale" },
  { label: "Valuing your car", href: "/buying-selling/valuation" },
  { label: "Part exchange explained", href: "/guides/part-exchange-explained" },
  { label: "Avoiding selling scams", href: "/guides/common-car-selling-scams" },
];

export default function BuyingSellingPage() {
  const guides = articles
    .filter((article) => ["buying-advice", "selling-advice"].includes(article.category))
    .slice(0, 6);

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[{ name: "Home", path: "/" }, { name: "Buying & Selling", path: "/buying-selling" }]}
          />
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3">Buying & selling centre</p>
              <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
                The two most expensive days in car ownership.
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                One process for buying well, one for selling safely. Check the car, understand the
                paperwork and know what your old one is worth before anyone makes you an offer.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/tools/inspection-checklist" className="btn-primary">
                Inspection checklist <ArrowRight />
              </Link>
              <Link href="/buying-selling/valuation" className="btn-outline">
                Value a car
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="shell grid gap-px border-b border-line bg-line py-0 lg:grid-cols-2">
        {[
          {
            eyebrow: "Buying",
            title: "From shortlist to handover",
            copy: "Choose a car that fits your budget and your parking, check its history, inspect it properly and negotiate without the pressure.",
            image: "/img/dealership.jpg",
            alt: "Illustrative photograph of a car dealership forecourt",
            links: buyingLinks,
            href: "/buying-selling/buying-a-car",
            cta: "Start with buying",
          },
          {
            eyebrow: "Selling",
            title: "From valuation to cleared funds",
            copy: "Price it from evidence, present it honestly, prepare the documents and protect yourself from payment and test-drive fraud.",
            image: "/img/key-handover.jpg",
            alt: "Illustrative photograph of car keys being handed over",
            links: sellingLinks,
            href: "/buying-selling/selling-a-car",
            cta: "Start with selling",
          },
        ].map((panel) => (
          <section key={panel.eyebrow} className="bg-paper px-0 py-10 sm:px-8">
            <div className="relative aspect-[16/9] overflow-hidden bg-fog">
              <Image src={panel.image} alt={panel.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="pt-6">
              <p className="eyebrow-accent">{panel.eyebrow}</p>
              <h2 className="mt-2 text-[1.65rem] font-semibold leading-tight sm:text-[2rem]">{panel.title}</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-graphite">{panel.copy}</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {panel.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="group flex items-center justify-between gap-4 py-3 text-sm text-ink">
                      <span className="group-hover:text-accent">{link.label}</span>
                      <ArrowRight className="text-graphite transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={panel.href} className="link-arrow mt-5">
                {panel.cta} <ArrowRight />
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className="shell py-14">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          <div className="bg-paper p-6 sm:p-8">
            <p className="eyebrow mb-3">Check before you commit</p>
            <h2 className="text-xl font-semibold">40 points, in the order that matters</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              Use the interactive inspection checklist at a viewing. It saves your progress in this
              browser and covers exterior, interior, tyres, brakes, history, warning lights, the test
              drive and the documents.
            </p>
            <Link href="/tools/inspection-checklist" className="link-arrow mt-5">
              Open the checklist <ArrowRight />
            </Link>
          </div>
          <div className="bg-paper p-6 sm:p-8">
            <p className="eyebrow mb-3">Know the number</p>
            <h2 className="text-xl font-semibold">An indicative value, not a promise</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              Our valuation guide uses a transparent model and reference data to show a range. It
              explains what a real buyer will consider — and why no responsible site should quote a
              live price without a data feed.
            </p>
            <Link href="/buying-selling/valuation" className="link-arrow mt-5">
              Understand your value <ArrowRight />
            </Link>
          </div>
          <div className="bg-paper p-6 sm:p-8">
            <p className="eyebrow mb-3">First car</p>
            <h2 className="text-xl font-semibold">Start with the whole cost</h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              Insurance, tax and the first service can cost more than the deposit. Work out a
              defensible budget before you fall for a car.
            </p>
            <Link href="/buying-selling/first-car" className="link-arrow mt-5">
              First car guide <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {[
            "Free buying checklist",
            "Selling checklist",
            "No dealer stock",
            "No sales calls",
          ].map((item) => (
            <p key={item} className="flex items-center gap-1.5 text-[0.6875rem] text-graphite">
              <Check className="text-accent" /> {item}
            </p>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white/60">
        <div className="shell py-14">
          <SectionHeading
            eyebrow="Latest guides"
            title="Buying and selling advice"
            description="Written for UK buyers and sellers, with the paperwork and the traps included."
            href="/guides"
            linkLabel="All guides"
          />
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
