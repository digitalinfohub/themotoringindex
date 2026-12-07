import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ReviewExplorer, type ReviewCardData } from "@/components/reviews/review-explorer";
import { JsonLd } from "@/components/seo/json-ld";
import { ArrowRight } from "@/components/ui/icons";
import { reviews, reviewVehicle } from "@/lib/content/reviews";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car reviews",
  description:
    "Independent UK car reviews scored across ten categories. Research-based assessments with the basis of every score stated clearly.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const cards: ReviewCardData[] = reviews.flatMap((review) => {
    const vehicle = reviewVehicle(review);
    if (!vehicle) return [];
    return [
      {
        slug: review.slug,
        title: review.title,
        image: review.image,
        imageAlt: review.imageAlt,
        overall: review.overall,
        manufacturer: vehicle.manufacturer,
        model: vehicle.model,
        year: vehicle.year,
        fuelType: vehicle.fuelType,
        bodyType: vehicle.bodyType,
        priceFrom: vehicle.priceFrom,
      },
    ];
  });

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }]} />
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3">The reviews index</p>
              <h1 className="max-w-2xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
                Every car, judged the same way.
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                Ten categories, ten scores and one honest assessment. Every review states whether
                it is based on research or a physical road test — never both by implication.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link href="/reviews/manufacturers" className="btn-outline">
                Manufacturer directory
              </Link>
              <Link href="/about/review-methodology" className="btn-primary">
                How we score <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="shell py-10 sm:py-12">
        <ReviewExplorer reviews={cards} />
        <p className="mt-10 max-w-3xl border-t border-line pt-4 text-xs leading-relaxed text-graphite">
          Scores are The Motoring Index&apos;s editorial assessment out of 10. They are not
          customer ratings, manufacturer claims or results from a single test. Specifications come
          from manufacturer-published data; prices are indicative list prices, not dealer offers.
        </p>
      </div>
    </>
  );
}
