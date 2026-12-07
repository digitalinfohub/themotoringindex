"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { formatCurrency, vehicleName } from "@/lib/format";
import { ArrowRight, ChevronDown, Reset } from "@/components/ui/icons";

export type ReviewCardData = {
  slug: string;
  title: string;
  image: string;
  imageAlt: string;
  overall: number;
  manufacturer: string;
  model: string;
  year: number;
  fuelType: string;
  bodyType: string;
  priceFrom: number;
};

const priceBands = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "Under £20,000", min: 0, max: 20000 },
  { label: "£20,000 – £30,000", min: 20000, max: 30000 },
  { label: "£30,000 – £40,000", min: 30000, max: 40000 },
  { label: "Over £40,000", min: 40000, max: Infinity },
];

export function ReviewExplorer({ reviews }: { reviews: ReviewCardData[] }) {
  const [manufacturer, setManufacturer] = useState("All");
  const [bodyType, setBodyType] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [priceBand, setPriceBand] = useState("Any price");
  const [sort, setSort] = useState("score");

  const manufacturers = useMemo(
    () => ["All", ...Array.from(new Set(reviews.map((r) => r.manufacturer))).sort()],
    [reviews],
  );
  const bodyTypes = useMemo(
    () => ["All", ...Array.from(new Set(reviews.map((r) => r.bodyType))).sort()],
    [reviews],
  );
  const fuelTypes = useMemo(
    () => ["All", ...Array.from(new Set(reviews.map((r) => r.fuelType))).sort()],
    [reviews],
  );

  const filtered = useMemo(() => {
    const band = priceBands.find((b) => b.label === priceBand) ?? priceBands[0];
    const list = reviews.filter(
      (review) =>
        (manufacturer === "All" || review.manufacturer === manufacturer) &&
        (bodyType === "All" || review.bodyType === bodyType) &&
        (fuelType === "All" || review.fuelType === fuelType) &&
        review.priceFrom >= band.min &&
        review.priceFrom < band.max,
    );
    return list.sort((a, b) =>
      sort === "score"
        ? b.overall - a.overall
        : sort === "price-low"
          ? a.priceFrom - b.priceFrom
          : sort === "price-high"
            ? b.priceFrom - a.priceFrom
            : a.manufacturer.localeCompare(b.manufacturer),
    );
  }, [reviews, manufacturer, bodyType, fuelType, priceBand, sort]);

  const reset = () => {
    setManufacturer("All");
    setBodyType("All");
    setFuelType("All");
    setPriceBand("Any price");
    setSort("score");
  };

  const activeCount = [
    manufacturer !== "All",
    bodyType !== "All",
    fuelType !== "All",
    priceBand !== "Any price",
  ].filter(Boolean).length;

  return (
    <div>
      <div className="border border-line bg-white p-4 sm:p-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <label className="block">
            <span className="field-label text-xs">Manufacturer</span>
            <span className="relative block">
              <select
                value={manufacturer}
                onChange={(event) => setManufacturer(event.target.value)}
                className="field-select py-2 text-sm"
              >
                {manufacturers.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="block">
            <span className="field-label text-xs">Body type</span>
            <span className="relative block">
              <select
                value={bodyType}
                onChange={(event) => setBodyType(event.target.value)}
                className="field-select py-2 text-sm"
              >
                {bodyTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="block">
            <span className="field-label text-xs">Fuel</span>
            <span className="relative block">
              <select
                value={fuelType}
                onChange={(event) => setFuelType(event.target.value)}
                className="field-select py-2 text-sm"
              >
                {fuelTypes.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="block">
            <span className="field-label text-xs">Price</span>
            <span className="relative block">
              <select
                value={priceBand}
                onChange={(event) => setPriceBand(event.target.value)}
                className="field-select py-2 text-sm"
              >
                {priceBands.map((band) => (
                  <option key={band.label} value={band.label}>
                    {band.label}
                  </option>
                ))}
              </select>
            </span>
          </label>
          <label className="block">
            <span className="field-label text-xs">Sort by</span>
            <span className="relative block">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="field-select py-2 text-sm"
              >
                <option value="score">Highest score</option>
                <option value="manufacturer">Manufacturer A–Z</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
            </span>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
          <p className="text-xs text-graphite" aria-live="polite">
            <strong className="text-ink">{filtered.length}</strong> of {reviews.length} reviews
            {activeCount ? ` · ${activeCount} filter${activeCount === 1 ? "" : "s"} active` : ""}
          </p>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs text-graphite underline decoration-line underline-offset-4 hover:text-accent"
          >
            <Reset /> Reset filters
          </button>
        </div>
      </div>

      {filtered.length ? (
        <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((review) => (
            <article key={review.slug} className="group card-hover">
              <Link href={`/reviews/${review.slug}`} className="block">
                <div className="relative aspect-[3/2] overflow-hidden bg-fog">
                  <Image
                    src={review.image}
                    alt={review.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center rounded-full bg-paper/95 font-sans text-sm font-semibold tabular-nums text-ink backdrop-blur">
                    {review.overall.toFixed(1)}
                  </div>
                </div>
                <div className="pt-4">
                  <p className="meta">
                    {review.manufacturer} · {review.bodyType}
                  </p>
                  <h3 className="mt-1.5 text-[1.2rem] font-semibold leading-snug transition-colors group-hover:text-accent">
                    {vehicleName(review.manufacturer, review.model)}
                  </h3>
                  <p className="mt-1 text-xs text-graphite">
                    {review.year} · {review.fuelType}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                    <p className="text-sm tabular-nums text-ink">
                      from {formatCurrency(review.priceFrom)}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[0.625rem] font-semibold uppercase tracking-[0.08em] text-ink">
                      Read review <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-line bg-white p-10 text-center">
          <p className="text-sm text-graphite">
            No reviews match those filters yet. Try a wider price band or reset.
          </p>
          <button type="button" onClick={reset} className="btn-outline mt-4">
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
