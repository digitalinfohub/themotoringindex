import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ArrowRight, Check, Info } from "@/components/ui/icons";
import { articlesByCategory } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car rental centre",
  description:
    "Independent UK car hire guidance: excess insurance, deposits, mileage limits, fuel policies, age rules and a full rental cost calculator. No fake booking marketplace.",
  path: "/car-rental",
});

const rentalGuides = [
  "car-hire-uk-guide",
  "rental-insurance-explained",
  "rental-deposits-mileage-fuel-policies",
];

const agreementChecks = [
  "Excess amount and what it does not cover",
  "Deposit hold: amount, method and release timing",
  "Mileage allowance and the excess rate per mile",
  "Fuel or charge policy and the refuelling charge",
  "Damage waiver exclusions: glass, tyres, roof, underside",
  "Additional driver fees and young-driver surcharges",
  "Age limits and licence-holding requirements",
  "Return time, late fees and the drop-off location",
];

export default function CarRentalPage() {
  const guides = rentalGuides
    .map((slug) => articlesByCategory("ownership").find((article) => article.slug === slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell grid gap-8 py-8 sm:py-11 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs
              items={[{ name: "Home", path: "/" }, { name: "Car rental", path: "/car-rental" }]}
            />
            <p className="eyebrow mb-3">Car rental centre</p>
            <h1 className="max-w-2xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
              Hire the car, not the surprises.
            </h1>
            <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-graphite">
              Independent guidance on what a rental really costs: the base rate is only the start.
              Excess insurance, deposits, mileage and fuel policies change the total.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/tools/rental-cost-calculator" className="btn-primary">
                Calculate rental cost <ArrowRight />
              </Link>
              <Link href="/guides/car-hire-uk-guide" className="btn-outline">
                How UK hire works
              </Link>
            </div>
            <p className="mt-5 flex max-w-lg items-start gap-2 text-[0.6875rem] leading-relaxed text-graphite">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              This is an information and comparison resource, not a booking marketplace. We do not
              display live availability, invented prices or sponsored listings.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-fog">
            <Image
              src="/img/city.jpg"
              alt="Illustrative photograph of a car on a British high street"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="shell py-12">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {[
            {
              title: "The price you see",
              copy: "Base rate, extras and taxes. It is rarely the price you pay at the desk.",
            },
            {
              title: "The price you pay",
              copy: "Insurance, deposit and mileage excess are where the real difference appears.",
            },
            {
              title: "The price you keep",
              copy: "The deposit is refundable, but it is still money tied up — sometimes for weeks.",
            },
          ].map((item, index) => (
            <div key={item.title} className="bg-paper p-6">
              <p className="font-mono text-[0.625rem] tabular-nums text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 text-lg font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-graphite">{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell grid gap-10 pb-14 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="mb-8 border-t border-ink/20 pt-5">
            <p className="eyebrow mb-2">Rental guides</p>
            <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Read before you book</h2>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {guides.map((article) => (
              <ArticleCard key={article.slug} article={article} variant="compact" />
            ))}
            <div className="flex flex-col justify-between border border-line bg-white p-6">
              <div>
                <p className="eyebrow mb-2">Calculator</p>
                <h3 className="text-xl font-semibold">Build the true total</h3>
                <p className="mt-2 text-sm leading-relaxed text-graphite">
                  Include the days, insurance, deposit, mileage, fuel and extra fees. The calculator
                  separates refundable deposit from actual spend.
                </p>
              </div>
              <Link href="/tools/rental-cost-calculator" className="link-arrow mt-5">
                Open calculator <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <p className="eyebrow mb-4">Check the agreement</p>
            <ul className="grid gap-x-8 gap-y-3 border-y border-line py-5 sm:grid-cols-2">
              {agreementChecks.map((check) => (
                <li key={check} className="flex gap-2 text-sm text-ink/80">
                  <Check className="mt-0.5 shrink-0 text-accent" /> {check}
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-2xl text-[0.6875rem] leading-relaxed text-graphite">
              Rental terms vary by provider, country and vehicle. Always read the specific agreement
              and confirm the excess, exclusions and deposit hold before signing. This page is
              general information, not legal or insurance advice.
            </p>
          </div>
        </div>

        <aside className="space-y-6">
          <div className="border border-line bg-ink p-6 text-paper">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/45">
              Rental cost calculator
            </p>
            <p className="mt-3 font-serif text-lg leading-snug text-paper">
              The daily rate is the least useful number on the booking page.
            </p>
            <Link href="/tools/rental-cost-calculator" className="link-arrow mt-5 text-paper hover:text-accent-light">
              See the full cost <ArrowRight />
            </Link>
          </div>
          <div className="border border-line bg-white p-6">
            <p className="eyebrow mb-3">Five questions to ask</p>
            <ol className="space-y-3">
              {[
                "What is the excess and is it per claim?",
                "When is the deposit released?",
                "What is the mileage cap?",
                "What fuel or charge level must I return?",
                "Which damage is excluded from the waiver?",
              ].map((question, index) => (
                <li key={question} className="flex gap-3 text-xs leading-relaxed text-graphite">
                  <span className="font-mono text-[0.5625rem] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {question}
                </li>
              ))}
            </ol>
          </div>
          <p className="border-t border-line pt-4 text-[0.6875rem] leading-relaxed text-graphite">
            No affiliate rental links are active. If provider links are added later, paid or
            sponsored placements will be labelled separately from editorial recommendations.
          </p>
        </aside>
      </section>
    </>
  );
}
