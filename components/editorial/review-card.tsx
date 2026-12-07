import Image from "next/image";
import Link from "next/link";
import type { Review } from "@/lib/content/types";
import { reviewVehicle, verdictLabel } from "@/lib/content/reviews";
import { ScoreDial } from "@/components/editorial/score";
import { formatCurrency, vehicleName } from "@/lib/format";
import { ArrowRight } from "@/components/ui/icons";

export function ReviewCard({
  review,
  tone = "light",
  compact = false,
  priority = false,
}: {
  review: Review;
  tone?: "light" | "dark";
  compact?: boolean;
  priority?: boolean;
}) {
  const vehicle = reviewVehicle(review);
  const dark = tone === "dark";

  return (
    <article className={`group card-hover ${compact ? "" : "h-full"}`}>
      <Link href={`/reviews/${review.slug}`} className="flex h-full flex-col">
        <div className="relative aspect-[3/2] overflow-hidden bg-fog">
          <Image
            src={review.image}
            alt={review.imageAlt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <div
            className={`absolute right-3 top-3 rounded-full ${
              dark ? "bg-ink" : "bg-paper/95 backdrop-blur"
            }`}
          >
            <ScoreDial
              score={review.overall}
              size="md"
              tone={dark ? "dark" : "light"}
              label={`${review.overall.toFixed(1)} out of 10`}
            />
          </div>
          <span className="absolute bottom-0 left-0 bg-accent px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-white">
            {review.basis === "Research-based" ? "Research-based review" : "Road test"}
          </span>
          <span className="absolute bottom-0 right-0 bg-ink/70 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-paper/75 backdrop-blur-sm">
            Illustrative image
          </span>
        </div>
        <div className={`flex flex-1 flex-col pt-4 ${dark ? "text-paper" : "text-ink"}`}>
          <p className={`meta ${dark ? "text-paper/45" : ""}`}>
            {vehicle?.manufacturer ?? "Vehicle"} · {vehicle?.bodyType ?? "Car"}
          </p>
          <h3 className="mt-1.5 text-[1.2rem] font-semibold leading-snug transition-colors group-hover:text-accent">
            {vehicle ? vehicleName(vehicle.manufacturer, vehicle.model) : review.title}
          </h3>
          {vehicle ? (
            <p className={`mt-1 text-[0.8125rem] ${dark ? "text-paper/50" : "text-graphite"}`}>
              {vehicle.year} · {vehicle.fuelType} · {vehicle.transmission}
            </p>
          ) : null}
          <div className="mt-auto flex items-end justify-between gap-4 pt-5">
            <div>
              <p className={`font-mono text-[0.5625rem] uppercase tracking-[0.12em] ${dark ? "text-paper/40" : "text-graphite"}`}>
                From
              </p>
              <p className={`text-[0.95rem] font-medium tabular-nums ${dark ? "text-paper" : "text-ink"}`}>
                {vehicle ? formatCurrency(vehicle.priceFrom) : "See review"}
              </p>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] ${
                dark ? "text-paper/70" : "text-ink"
              }`}
            >
              {verdictLabel(review.overall)} <ArrowRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
