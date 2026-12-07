"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Vehicle } from "@/lib/content/types";
import {
  bodyTypes,
  fuelTypes,
  manufacturers,
  vehicles,
} from "@/lib/vehicles";
import { formatCurrency, formatNumber, vehicleName } from "@/lib/format";
import {
  ArrowRight,
  Bolt,
  Car,
  Check,
  ChevronDown,
  Reset,
  Search,
} from "@/components/ui/icons";

type SortKey = "price-asc" | "price-desc" | "range" | "boot" | "power";

const ANY_BUDGET = 60000;

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "range", label: "Electric range: longest" },
  { value: "boot", label: "Boot: largest" },
  { value: "power", label: "Power: highest" },
];

function economyLabel(vehicle: Vehicle) {
  if (vehicle.fuelType === "Electric") {
    return vehicle.economyMpge
      ? `${vehicle.economyMpge.toFixed(1)} mi/kWh`
      : "Electric";
  }
  return vehicle.economyMpg ? `${vehicle.economyMpg.toFixed(1)} mpg` : "—";
}

function resultHref(vehicle: Vehicle) {
  return vehicle.reviewSlug
    ? `/reviews/${vehicle.reviewSlug}`
    : `/tools/compare?cars=${vehicle.id}`;
}

export function CarFinder({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [maxBudget, setMaxBudget] = useState(ANY_BUDGET);
  const [manufacturer, setManufacturer] = useState("All");
  const [bodyType, setBodyType] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [transmission, setTransmission] = useState("All");
  const [size, setSize] = useState("All");
  const [seats, setSeats] = useState("any");
  const [availability, setAvailability] = useState("all");
  const [electrifiedOnly, setElectrifiedOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("price-asc");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filters = useMemo(
    () => ({
      query: query.trim().toLowerCase(),
      maxBudget,
      manufacturer,
      bodyType,
      fuelType,
      transmission,
      size,
      seats: seats === "any" ? 0 : Number(seats),
      availability,
      electrifiedOnly,
    }),
    [query, maxBudget, manufacturer, bodyType, fuelType, transmission, size, seats, availability, electrifiedOnly],
  );

  const results = useMemo(() => {
    const list = vehicles.filter((vehicle) => {
      const haystack = [
        vehicle.manufacturer,
        vehicle.model,
        vehicle.variant,
        vehicle.bodyType,
        vehicle.fuelType,
      ]
        .join(" ")
        .toLowerCase();

      if (filters.query && !haystack.includes(filters.query)) return false;
      if (vehicle.priceFrom > filters.maxBudget) return false;
      if (filters.manufacturer !== "All" && vehicle.manufacturer !== filters.manufacturer)
        return false;
      if (filters.bodyType !== "All" && vehicle.bodyType !== filters.bodyType) return false;
      if (filters.fuelType !== "All" && vehicle.fuelType !== filters.fuelType) return false;
      if (
        filters.transmission !== "All" &&
        vehicle.transmission !== filters.transmission
      )
        return false;
      if (filters.size !== "All" && vehicle.size !== filters.size) return false;
      if (vehicle.seats < filters.seats) return false;

      if (filters.availability === "new" && vehicle.availability === "Used") return false;
      if (filters.availability === "used" && vehicle.availability === "New") return false;

      if (
        filters.electrifiedOnly &&
        !["Electric", "Hybrid", "Plug-in hybrid"].includes(vehicle.fuelType)
      )
        return false;

      return true;
    });

    return list.sort((a, b) => {
      switch (sort) {
        case "price-desc":
          return b.priceFrom - a.priceFrom;
        case "range":
          return (b.rangeMiles ?? -1) - (a.rangeMiles ?? -1);
        case "boot":
          return b.bootLitres - a.bootLitres;
        case "power":
          return b.powerHp - a.powerHp;
        case "price-asc":
        default:
          return a.priceFrom - b.priceFrom;
      }
    });
  }, [filters, sort]);

  const activeFilterCount = [
    maxBudget < ANY_BUDGET,
    manufacturer !== "All",
    bodyType !== "All",
    fuelType !== "All",
    transmission !== "All",
    size !== "All",
    seats !== "any",
    availability !== "all",
    electrifiedOnly,
    query.trim() !== "",
  ].filter(Boolean).length;

  const reset = () => {
    setQuery("");
    setMaxBudget(ANY_BUDGET);
    setManufacturer("All");
    setBodyType("All");
    setFuelType("All");
    setTransmission("All");
    setSize("All");
    setSeats("any");
    setAvailability("all");
    setElectrifiedOnly(false);
    setSort("price-asc");
  };

  const budgetLabel = (value: number) =>
    value >= ANY_BUDGET ? "Any budget" : formatCurrency(value);

  return (
    <div>
      <div className="border border-line bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:p-5">
          <div>
            <p className="eyebrow">Filter the catalogue</p>
            <p className="mt-1 text-[0.8125rem] text-graphite" aria-live="polite">
              <strong className="text-ink">{results.length}</strong> of {vehicles.length} models
              {activeFilterCount
                ? ` · ${activeFilterCount} filter${activeFilterCount === 1 ? "" : "s"} active`
                : ""}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="hidden items-center gap-1.5 text-xs text-graphite underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-accent sm:inline-flex"
            >
              <Reset /> Reset
            </button>
            <button
              type="button"
              onClick={() => setFiltersOpen((open) => !open)}
              className="inline-flex items-center gap-2 border border-ink/15 px-3 py-2 text-xs font-medium text-ink lg:hidden"
              aria-expanded={filtersOpen}
              aria-controls="finder-filters"
            >
              Filters
              {activeFilterCount ? (
                <span className="flex h-4 min-w-4 items-center justify-center bg-accent px-1 text-[0.5625rem] text-white">
                  {activeFilterCount}
                </span>
              ) : null}
              <ChevronDown
                className={`transition-transform ${filtersOpen ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        </div>

        <div
          id="finder-filters"
          className={`${filtersOpen ? "block" : "hidden"} p-4 sm:p-5 lg:block`}
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <label className="block sm:col-span-2">
              <span className="field-label">Search</span>
              <span className="flex items-center gap-2 border-b border-ink/25 focus-within:border-accent">
                <Search className="shrink-0 text-graphite" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Manufacturer, model or body type"
                  className="w-full bg-transparent py-2.5 text-sm text-ink placeholder:text-graphite/60 focus:outline-none"
                  aria-label="Search the vehicle catalogue by manufacturer or model"
                />
              </span>
            </label>

            <label className="block">
              <span className="flex items-baseline justify-between gap-2">
                <span className="field-label">Maximum budget</span>
                <span className="font-mono text-xs tabular-nums text-ink">
                  {budgetLabel(maxBudget)}
                </span>
              </span>
              <span className="mt-3 block">
                <input
                  type="range"
                  min={10000}
                  max={ANY_BUDGET}
                  step={500}
                  value={maxBudget}
                  onChange={(event) => setMaxBudget(Number(event.target.value))}
                  aria-label="Maximum budget"
                  className="cursor-pointer"
                />
              </span>
              <span className="mt-1 flex justify-between font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite/70">
                <span>{formatCurrency(10000)}</span>
                <span>Any</span>
              </span>
            </label>

            <label className="block">
              <span className="field-label">Sort results</span>
              <span className="relative block">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortKey)}
                  className="field-select py-2 text-sm"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">Manufacturer</span>
              <span className="relative block">
                <select
                  value={manufacturer}
                  onChange={(event) => setManufacturer(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="All">All manufacturers</option>
                  {manufacturers.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">Body type</span>
              <span className="relative block">
                <select
                  value={bodyType}
                  onChange={(event) => setBodyType(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="All">All body types</option>
                  {bodyTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">Fuel type</span>
              <span className="relative block">
                <select
                  value={fuelType}
                  onChange={(event) => setFuelType(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="All">All fuel types</option>
                  {fuelTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">Transmission</span>
              <span className="relative block">
                <select
                  value={transmission}
                  onChange={(event) => setTransmission(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="All">Automatic or manual</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">Vehicle size</span>
              <span className="relative block">
                <select
                  value={size}
                  onChange={(event) => setSize(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="All">All sizes</option>
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">Minimum seats</span>
              <span className="relative block">
                <select
                  value={seats}
                  onChange={(event) => setSeats(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="any">Any</option>
                  <option value="4">4 or more</option>
                  <option value="5">5 or more</option>
                  <option value="7">7 or more</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <label className="block">
              <span className="field-label">New or used</span>
              <span className="relative block">
                <select
                  value={availability}
                  onChange={(event) => setAvailability(event.target.value)}
                  className="field-select py-2 text-sm"
                >
                  <option value="all">New or used</option>
                  <option value="new">New models</option>
                  <option value="used">Available used</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
              </span>
            </label>

            <div className="flex items-end sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-2.5 border border-line bg-paper px-3.5 py-3">
                <input
                  type="checkbox"
                  checked={electrifiedOnly}
                  onChange={(event) => setElectrifiedOnly(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[#C2462B]"
                />
                <span>
                  <span className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-ink">
                    <Bolt className="h-3.5 w-3.5 text-accent" /> Electric or hybrid only
                  </span>
                  <span className="mt-0.5 block text-[0.625rem] text-graphite">
                    Electric, full hybrid and plug-in hybrid models in this catalogue.
                  </span>
                </span>
              </label>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-line pt-3 sm:hidden">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs text-graphite"
            >
              <Reset /> Reset filters
            </button>
            <button
              type="button"
              onClick={() => setFiltersOpen(false)}
              className="text-xs font-semibold uppercase tracking-[0.08em] text-ink"
            >
              Show {results.length} results
            </button>
          </div>
        </div>
      </div>

      {results.length ? (
        <ul
          className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Matching vehicles"
        >
          {results.map((vehicle) => (
            <li key={vehicle.id}>
              <article className="group flex h-full flex-col border border-line bg-white transition-colors hover:border-ink/25">
                <Link
                  href={resultHref(vehicle)}
                  className="relative block aspect-[3/2] overflow-hidden bg-fog"
                  aria-label={
                    vehicle.reviewSlug
                      ? `Read the ${vehicleName(vehicle.manufacturer, vehicle.model)} review`
                      : `Compare the ${vehicleName(vehicle.manufacturer, vehicle.model)}`
                  }
                >
                  <Image
                    src={vehicle.image}
                    alt={vehicle.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-2.5 top-2.5 bg-paper/95 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-ink backdrop-blur">
                    {vehicle.fuelType}
                  </span>
                  <span className="absolute bottom-0 right-0 bg-ink/85 px-3 py-1.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-paper/70 backdrop-blur">
                    Illustrative image
                  </span>
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <p className="meta">
                    {vehicle.manufacturer} · {vehicle.year}
                  </p>
                  <h3 className="mt-1 text-[1.0625rem] font-semibold leading-snug text-ink">
                    <Link href={resultHref(vehicle)} className="transition-colors hover:text-accent">
                      {vehicle.model}
                    </Link>
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-[0.6875rem] text-graphite">
                    {vehicle.variant}
                  </p>

                  <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5 border-t border-line pt-3 text-[0.6875rem]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">Power</dt>
                      <dd className="tabular-nums text-ink">{formatNumber(vehicle.powerHp)} hp</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">0–62</dt>
                      <dd className="tabular-nums text-ink">
                        {vehicle.zeroTo62 ? `${vehicle.zeroTo62.toFixed(1)} s` : "—"}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">Boot</dt>
                      <dd className="tabular-nums text-ink">{formatNumber(vehicle.bootLitres)} L</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">Seats</dt>
                      <dd className="tabular-nums text-ink">{vehicle.seats}</dd>
                    </div>
                    <div className="col-span-2 flex justify-between gap-2">
                      <dt className="text-graphite">
                        {vehicle.fuelType === "Electric" ? "Range · efficiency" : "Economy"}
                      </dt>
                      <dd className="tabular-nums text-ink">
                        {vehicle.rangeMiles
                          ? `${formatNumber(vehicle.rangeMiles)} mi · ${economyLabel(vehicle)}`
                          : economyLabel(vehicle)}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-3">
                    <div>
                      <p className="font-mono text-[0.5rem] uppercase tracking-[0.1em] text-graphite">
                        From
                      </p>
                      <p className="text-[0.9375rem] font-medium tabular-nums text-ink">
                        {formatCurrency(vehicle.priceFrom)}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 text-right">
                      <Link
                        href={`/tools/compare?cars=${vehicle.id}`}
                        className="text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-accent-deep hover:text-accent"
                      >
                        Compare
                      </Link>
                      {vehicle.reviewSlug ? (
                        <Link
                          href={`/reviews/${vehicle.reviewSlug}`}
                          className="inline-flex items-center gap-1 text-[0.625rem] font-medium text-ink hover:text-accent"
                        >
                          Read review <ArrowRight className="h-3 w-3" />
                        </Link>
                      ) : (
                        <span className="text-[0.625rem] text-graphite">Reference data</span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 border border-line bg-white p-10 text-center">
          <span className="mx-auto flex h-11 w-11 items-center justify-center border border-ink/15 text-graphite">
            <Car />
          </span>
          <p className="mt-4 font-serif text-lg text-ink">No cars match those filters.</p>
          <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-graphite">
            The catalogue holds {vehicles.length} current UK models. Try raising the budget,
            widening the body type or clearing the search.
          </p>
          <button type="button" onClick={reset} className="btn-outline mt-5">
            Reset all filters
          </button>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
        <p className="max-w-2xl text-[0.6875rem] leading-relaxed text-graphite">
          Structured reference database of current UK models. These are not listings, not
          fictional vehicles and not live availability. Prices are indicative manufacturer list
          prices; specifications are manufacturer-published and rounded. Verify with the
          manufacturer or a dealer before buying.
        </p>
        <Link href="/tools/compare" className="link-arrow shrink-0 text-[0.6875rem]">
          Compare shortlisted cars <ArrowRight />
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 rounded-none border border-line bg-paper-deep/50 p-4">
        {["Reference catalogue", "No listings", "Nothing stored", "No sign-up"].map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5 text-[0.6875rem] text-graphite">
            <Check className="text-accent" /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}
