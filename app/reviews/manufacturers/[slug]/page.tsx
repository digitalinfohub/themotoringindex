import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ReviewCard } from "@/components/editorial/review-card";
import { ArrowRight } from "@/components/ui/icons";
import {
  manufacturerSlug,
  manufacturers,
  vehiclesByManufacturer,
} from "@/lib/vehicles";
import { reviews, reviewVehicle } from "@/lib/content/reviews";
import { buildMetadata } from "@/lib/seo";
import { formatCurrency, formatNumber } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

const findManufacturer = (slug: string) =>
  manufacturers.find((manufacturer) => manufacturerSlug(manufacturer) === slug);

export function generateStaticParams() {
  return manufacturers.map((manufacturer) => ({
    slug: manufacturerSlug(manufacturer),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const manufacturer = findManufacturer(slug);
  if (!manufacturer) return {};
  return buildMetadata({
    title: `${manufacturer} reviews and models`,
    description: `The Motoring Index coverage of ${manufacturer}: model specifications, reference prices and research-based reviews.`,
    path: `/reviews/manufacturers/${slug}`,
  });
}

export default async function ManufacturerPage({ params }: Props) {
  const { slug } = await params;
  const manufacturer = findManufacturer(slug);
  if (!manufacturer) notFound();

  const models = vehiclesByManufacturer(manufacturer);
  const manufacturerReviews = reviews.filter(
    (review) => reviewVehicle(review)?.manufacturer === manufacturer,
  );

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Reviews", path: "/reviews" },
              { name: "Manufacturers", path: "/reviews/manufacturers" },
              { name: manufacturer, path: `/reviews/manufacturers/${slug}` },
            ]}
          />
          <p className="eyebrow mb-3">Manufacturer</p>
          <h1 className="text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            {manufacturer}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            {manufacturerReviews.length
              ? `${manufacturerReviews.length} research-based review${manufacturerReviews.length === 1 ? "" : "s"} and ${models.length} reference model${models.length === 1 ? "" : "s"} in the catalogue.`
              : `${models.length} reference model${models.length === 1 ? "" : "s"} in the catalogue. We have not yet published a full review.`}
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        {manufacturerReviews.length ? (
          <section aria-labelledby="manufacturer-reviews">
            <h2 id="manufacturer-reviews" className="mb-6 border-t border-ink/20 pt-5 text-2xl font-semibold">
              Reviews
            </h2>
            <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {manufacturerReviews.map((review) => (
                <ReviewCard key={review.slug} review={review} />
              ))}
            </div>
          </section>
        ) : null}

        <section className={manufacturerReviews.length ? "mt-14" : ""} aria-labelledby="manufacturer-models">
          <div className="mb-6 flex items-end justify-between gap-4 border-t border-ink/20 pt-5">
            <h2 id="manufacturer-models" className="text-2xl font-semibold">
              Models in the reference catalogue
            </h2>
            <Link href="/tools/car-finder" className="link-arrow hidden sm:inline-flex">
              Filter all cars <ArrowRight />
            </Link>
          </div>
          <div className="overflow-x-auto border border-line bg-white">
            <table className="table-spec">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Body</th>
                  <th>Fuel</th>
                  <th>Power</th>
                  <th>Price from</th>
                  <th>Review</th>
                </tr>
              </thead>
              <tbody>
                {models.map((model) => {
                  const review = manufacturerReviews.find(
                    (item) => item.vehicleId === model.id,
                  );
                  return (
                    <tr key={model.id}>
                      <td>
                        <span className="font-medium text-ink">
                          {model.model}
                        </span>
                        <span className="mt-0.5 block text-xs text-graphite">
                          {model.variant}
                        </span>
                      </td>
                      <td>{model.bodyType}</td>
                      <td>{model.fuelType}</td>
                      <td>{formatNumber(model.powerHp)} hp</td>
                      <td>{formatCurrency(model.priceFrom)}</td>
                      <td>
                        {review ? (
                          <Link
                            href={`/reviews/${review.slug}`}
                            className="text-accent-deep underline underline-offset-4 hover:text-accent"
                          >
                            Read review
                          </Link>
                        ) : (
                          <Link
                            href={`/tools/compare?cars=${model.id}`}
                            className="text-graphite underline underline-offset-4 hover:text-accent"
                          >
                            Compare
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
            Prices are indicative manufacturer list prices, not offers or dealer stock. Verify
            the exact variant and price with the manufacturer.
          </p>
        </section>
      </div>
    </>
  );
}
