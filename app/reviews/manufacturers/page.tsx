import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArrowRight } from "@/components/ui/icons";
import { buildMetadata } from "@/lib/seo";
import { manufacturerSlug, manufacturers, vehiclesByManufacturer } from "@/lib/vehicles";
import { reviews, reviewVehicle } from "@/lib/content/reviews";
import { formatCurrency } from "@/lib/format";

export const metadata: Metadata = buildMetadata({
  title: "Car manufacturer directory",
  description:
    "Browse UK car manufacturers covered by The Motoring Index, with model counts, reviews and reference prices.",
  path: "/reviews/manufacturers",
});

export default function ManufacturersPage() {
  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Reviews", path: "/reviews" },
              { name: "Manufacturers", path: "/reviews/manufacturers" },
            ]}
          />
          <p className="eyebrow mb-3">Manufacturer directory</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            Browse by marque.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            Every manufacturer in our reference catalogue, with the models we cover and the
            reviews we have published. The catalogue is a research tool, not dealer stock.
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-14">
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {manufacturers.map((manufacturer) => {
            const models = vehiclesByManufacturer(manufacturer);
            const reviewCount = reviews.filter(
              (review) => reviewVehicle(review)?.manufacturer === manufacturer,
            ).length;
            const lowest = Math.min(...models.map((model) => model.priceFrom));
            return (
              <Link
                key={manufacturer}
                href={`/reviews/manufacturers/${manufacturerSlug(manufacturer)}`}
                className="group flex flex-col bg-paper p-6 transition-colors hover:bg-white"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center border border-ink/15 font-sans text-lg font-semibold text-ink">
                    {manufacturer.slice(0, 1)}
                  </span>
                  <ArrowRight className="text-graphite transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                </div>
                <h2 className="mt-5 text-lg font-semibold text-ink transition-colors group-hover:text-accent">
                  {manufacturer}
                </h2>
                <p className="mt-1 text-xs text-graphite">
                  {models.length} model{models.length === 1 ? "" : "s"} ·{" "}
                  {reviewCount} review{reviewCount === 1 ? "" : "s"}
                </p>
                <div className="mt-4 border-t border-line pt-3">
                  <p className="text-[0.6875rem] text-graphite">
                    Models from{" "}
                    <span className="tabular-nums text-ink">{formatCurrency(lowest)}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
