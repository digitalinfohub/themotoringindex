import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ReviewCard } from "@/components/editorial/review-card";
import { ArrowRight, Bolt, Check } from "@/components/ui/icons";
import { articlesByCategory } from "@/lib/content/articles";
import { reviews, reviewVehicle } from "@/lib/content/reviews";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Electric vehicle centre",
  description:
    "Independent UK electric car guidance: charging costs, home and public charging, battery health, real-world range, used EV checks and the EV models worth shortlisting.",
  path: "/electric-vehicles",
});

const startHere = [
  {
    title: "What it costs to charge",
    copy: "Home, public and rapid charging compared with worked examples.",
    href: "/guides/ev-charging-costs-explained",
  },
  {
    title: "Home charging, set up properly",
    copy: "Charger power, installation, tariffs and off-street parking.",
    href: "/guides/home-charging-guide",
  },
  {
    title: "Public charging without the guesswork",
    copy: "Connectors, networks, payment and planning a long journey.",
    href: "/guides/public-charging-guide",
  },
  {
    title: "Buying a used EV",
    copy: "Battery health, warranty, software and the checks that matter.",
    href: "/guides/what-to-check-before-buying-used-ev",
  },
];

export default function ElectricVehiclesPage() {
  const evGuides = articlesByCategory("electric-vehicles").slice(0, 6);
  const evReviews = reviews
    .filter((review) => reviewVehicle(review)?.fuelType === "Electric")
    .slice(0, 3);

  return (
    <>
      <section className="bg-ink text-paper">
        <div className="shell grid gap-8 py-10 sm:py-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs
              tone="dark"
              items={[{ name: "Home", path: "/" }, { name: "Electric vehicles", path: "/electric-vehicles" }]}
            />
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.18em] text-accent-light">
              Electric vehicle centre
            </p>
            <h1 className="mt-3 max-w-2xl text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.035em] text-paper sm:text-[3.25rem]">
              Electric, without the evangelism.
            </h1>
            <p className="mt-4 max-w-xl font-serif text-[1.05rem] leading-relaxed text-paper/65 sm:text-[1.15rem]">
              What an EV costs to charge, how far it really goes, what a battery warranty covers and
              when electric simply is not the right answer.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/tools/ev-charging-calculator" className="bg-paper px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-accent hover:text-white">
                Charging calculator
              </Link>
              <Link href="/guides/petrol-vs-hybrid-vs-electric" className="border border-paper/30 px-5 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-paper transition-colors hover:border-paper">
                Petrol vs hybrid vs electric
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {["Independent guidance", "No retailer links sold as advice"].map((item) => (
                <li key={item} className="flex items-center gap-1.5 text-[0.6875rem] text-paper/50">
                  <Check className="text-accent-light" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src="/img/ev-charging.jpg"
              alt="Illustrative photograph of an electric car charging at night"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper-deep/50">
        <div className="shell grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {startHere.map((item, index) => (
            <Link key={item.href} href={item.href} className="group bg-paper p-5 sm:p-6">
              <div className="flex items-start justify-between">
                <Bolt className="h-5 w-5 text-accent" />
                <span className="font-mono text-[0.5625rem] tabular-nums text-graphite/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="mt-4 text-[0.98rem] font-semibold leading-snug text-ink group-hover:text-accent">
                {item.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-graphite">{item.copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="mb-8 border-t border-ink/20 pt-5">
              <p className="eyebrow mb-2">The library</p>
              <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">EV guides</h2>
            </div>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {evGuides.map((article) => (
                <ArticleCard key={article.slug} article={article} variant="compact" />
              ))}
            </div>

            {evReviews.length ? (
              <div className="mt-14">
                <div className="mb-8 flex items-end justify-between gap-6 border-t border-ink/20 pt-5">
                  <div>
                    <p className="eyebrow mb-2">Research-based reviews</p>
                    <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Electric cars assessed</h2>
                  </div>
                  <Link href="/reviews" className="link-arrow hidden sm:inline-flex">
                    All reviews <ArrowRight />
                  </Link>
                </div>
                <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
                  {evReviews.map((review) => (
                    <ReviewCard key={review.slug} review={review} compact />
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="space-y-6">
            <div className="border border-line bg-ink p-6 text-paper">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/45">
                Work out your numbers
              </p>
              <ul className="mt-4 divide-y divide-paper/10">
                {[
                  { label: "EV charging cost", href: "/tools/ev-charging-calculator" },
                  { label: "Running costs", href: "/tools/running-cost-calculator" },
                  { label: "Compare electric cars", href: "/tools/compare" },
                  { label: "Find an electric car", href: "/tools/car-finder" },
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
              <p className="eyebrow mb-3">The honest caveats</p>
              <ul className="space-y-2.5">
                {[
                  "Official range is a best case; cold motorway driving reduces it.",
                  "Rapid charging usually costs far more per mile than home charging.",
                  "Public charging pricing and reliability vary by network and location.",
                  "A used EV's battery health and warranty matter more than its age.",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-xs leading-relaxed text-graphite">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-paper-deep/60 p-6">
              <p className="eyebrow mb-2">Still deciding?</p>
              <p className="text-xs leading-relaxed text-graphite">
                The fuel-type decision depends on your parking and journeys more than the car. Read
                the comparison guide before you shortlist.
              </p>
              <Link href="/guides/petrol-vs-hybrid-vs-electric" className="link-arrow mt-3">
                Read the guide <ArrowRight />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
