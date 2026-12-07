"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { vehicles } from "@/lib/vehicles";
import type { Vehicle } from "@/lib/content/types";
import { formatCurrency, formatNumber, vehicleName } from "@/lib/format";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Close,
  Plus,
  Reset,
  Search,
} from "@/components/ui/icons";

type SortKey = "price" | "power" | "range";

const MAX_CARS = 3;

const quickStarts: { label: string; ids: string[] }[] = [
  { label: "Yaris vs Sandero", ids: ["toyota-yaris", "dacia-sandero"] },
  { label: "MG4 vs Corsa Electric", ids: ["mg4-ev", "vauxhall-corsa-electric"] },
  { label: "Model 3 vs EV6", ids: ["tesla-model-3", "kia-ev6"] },
];

type Row = {
  label: string;
  values: string[];
  best?: "min" | "max";
  raw?: (number | null)[];
};

function SpecRowView({ row, selected }: { row: Row; selected: Vehicle[] }) {
  const bestIndices = useMemo(() => {
    if (!row.best || !row.raw || selected.length < 2) return new Set<number>();
    const present = row.raw
      .map((value, index) => ({ value, index }))
      .filter((item): item is { value: number; index: number } => item.value !== null);
    if (present.length < 2) return new Set<number>();
    const target =
      row.best === "min"
        ? Math.min(...present.map((item) => item.value))
        : Math.max(...present.map((item) => item.value));
    const distinct = new Set(present.map((item) => item.value)).size;
    if (distinct < 2) return new Set<number>();
    return new Set(
      present.filter((item) => item.value === target).map((item) => item.index),
    );
  }, [row, selected.length]);

  return (
    <tr className="border-b border-line last:border-b-0">
      <th
        scope="row"
        className="sticky left-0 z-10 min-w-[150px] border-r border-line bg-paper px-3 py-3 text-left align-top text-[0.6875rem] font-normal uppercase tracking-[0.08em] text-graphite sm:px-4"
      >
        {row.label}
      </th>
      {row.values.map((value, index) => {
        const isBest = bestIndices.has(index);
        return (
          <td
            key={`${row.label}-${index}`}
            className={`min-w-[190px] px-3 py-3 align-top text-sm tabular-nums sm:px-4 ${
              isBest ? "font-semibold text-ink" : "text-ink/80"
            }`}
          >
            <span className="inline-flex flex-wrap items-center gap-1.5">
              {value}
              {isBest ? (
                <span
                  className="bg-accent/10 px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-accent-deep"
                  title={row.best === "min" ? "Lowest figure in this comparison" : "Highest figure in this comparison"}
                >
                  Best
                </span>
              ) : null}
            </span>
          </td>
        );
      })}
    </tr>
  );
}

export function CompareCars({ initialIds = [] }: { initialIds?: string[] }) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialIds.filter((id) => vehicles.some((vehicle) => vehicle.id === id)).slice(0, MAX_CARS),
  );
  const [query, setQuery] = useState("");
  const [pickerOpen, setPickerOpen] = useState(initialIds.length === 0);
  const [sortKey, setSortKey] = useState<SortKey>("price");
  const [notice, setNotice] = useState("");

  const selected = useMemo(
    () =>
      selectedIds
        .map((id) => vehicles.find((vehicle) => vehicle.id === id))
        .filter((vehicle): vehicle is Vehicle => Boolean(vehicle)),
    [selectedIds],
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const query = selected.length
      ? `?cars=${selected.map((car) => car.id).join(",")}`
      : "";
    // Keep the current deployment path (including the GitHub Pages base path)
    // so a shared or reloaded comparison URL still resolves.
    const url = new URL(window.location.href);
    url.search = query;
    window.history.replaceState(null, "", url);
  }, [selected]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(""), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const sortedVehicles = useMemo(() => {
    const list = [...vehicles];
    if (sortKey === "price") list.sort((a, b) => a.priceFrom - b.priceFrom);
    if (sortKey === "power") list.sort((a, b) => b.powerHp - a.powerHp);
    if (sortKey === "range") {
      list.sort((a, b) => (b.rangeMiles ?? -1) - (a.rangeMiles ?? -1));
    }
    return list;
  }, [sortKey]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sortedVehicles;
    return sortedVehicles.filter((vehicle) =>
      [vehicle.manufacturer, vehicle.model, vehicle.variant, vehicle.bodyType, vehicle.fuelType]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query, sortedVehicles]);

  const addVehicle = (id: string) => {
    if (selectedIds.includes(id)) return;
    if (selectedIds.length >= MAX_CARS) {
      setNotice(`You can compare up to ${MAX_CARS} vehicles at a time. Remove one to add another.`);
      return;
    }
    setSelectedIds((current) => [...current, id]);
    setQuery("");
  };

  const removeVehicle = (id: string) => {
    setSelectedIds((current) => current.filter((item) => item !== id));
  };

  const reset = () => {
    setSelectedIds([]);
    setQuery("");
    setPickerOpen(true);
    setNotice("");
  };

  const rows: Row[] = useMemo(() => {
    if (selected.length < 1) return [];
    const cols = selected;
    const value = (fn: (vehicle: Vehicle) => string) => cols.map(fn);
    const numbers = (fn: (vehicle: Vehicle) => number | null) => cols.map(fn);

    return [
      {
        label: "Price from",
        values: value((vehicle) => formatCurrency(vehicle.priceFrom)),
        best: "min",
        raw: numbers((vehicle) => vehicle.priceFrom),
      },
      {
        label: "Body type",
        values: value((vehicle) => vehicle.bodyType),
      },
      {
        label: "Fuel type",
        values: value((vehicle) => vehicle.fuelType),
      },
      {
        label: "Transmission",
        values: value((vehicle) => vehicle.transmission),
      },
      {
        label: "Power",
        values: value((vehicle) => `${formatNumber(vehicle.powerHp)} hp`),
        best: "max",
        raw: numbers((vehicle) => vehicle.powerHp),
      },
      {
        label: "0–62 mph",
        values: value((vehicle) =>
          vehicle.zeroTo62 === null ? "—" : `${vehicle.zeroTo62.toFixed(1)} s`,
        ),
        best: "min",
        raw: numbers((vehicle) => vehicle.zeroTo62),
      },
      {
        label: "Top speed",
        values: value((vehicle) => `${formatNumber(vehicle.topSpeedMph)} mph`),
        best: "max",
        raw: numbers((vehicle) => vehicle.topSpeedMph),
      },
      {
        label: "Economy",
        values: value((vehicle) =>
          vehicle.fuelType === "Electric"
            ? vehicle.economyMpge
              ? `${vehicle.economyMpge.toFixed(1)} mi/kWh`
              : "—"
            : vehicle.economyMpg
              ? `${vehicle.economyMpg.toFixed(1)} mpg`
              : "—",
        ),
      },
      {
        label: "Electric range",
        values: value((vehicle) =>
          vehicle.rangeMiles ? `${formatNumber(vehicle.rangeMiles)} mi` : "—",
        ),
        best: "max",
        raw: numbers((vehicle) => vehicle.rangeMiles),
      },
      {
        label: "Battery",
        values: value((vehicle) =>
          vehicle.batteryKwh ? `${vehicle.batteryKwh.toFixed(1)} kWh` : "—",
        ),
      },
      {
        label: "Boot capacity",
        values: value((vehicle) => `${formatNumber(vehicle.bootLitres)} L`),
        best: "max",
        raw: numbers((vehicle) => vehicle.bootLitres),
      },
      {
        label: "Seats",
        values: value((vehicle) => String(vehicle.seats)),
        best: "max",
        raw: numbers((vehicle) => vehicle.seats),
      },
      {
        label: "Warranty",
        values: value(
          (vehicle) =>
            `${vehicle.warrantyYears} yr / ${formatNumber(vehicle.warrantyMiles)} mi`,
        ),
        best: "max",
        raw: numbers((vehicle) => vehicle.warrantyYears),
      },
      {
        label: "CO₂ emissions",
        values: value((vehicle) => `${formatNumber(vehicle.co2)} g/km`),
      },
      {
        label: "Vehicle size",
        values: value((vehicle) => vehicle.size),
      },
    ];
  }, [selected]);

  const highlights = useMemo(() => {
    if (selected.length < 2) return [];
    const items: { label: string; vehicle: Vehicle; detail: string }[] = [];

    const cheapest = [...selected].sort((a, b) => a.priceFrom - b.priceFrom)[0];
    items.push({
      label: "Lowest list price",
      vehicle: cheapest,
      detail: formatCurrency(cheapest.priceFrom),
    });

    const biggestBoot = [...selected].sort((a, b) => b.bootLitres - a.bootLitres)[0];
    items.push({
      label: "Largest boot",
      vehicle: biggestBoot,
      detail: `${formatNumber(biggestBoot.bootLitres)} litres`,
    });

    const withRange = selected.filter((vehicle) => vehicle.rangeMiles !== null);
    if (withRange.length === selected.length) {
      const longest = [...withRange].sort(
        (a, b) => (b.rangeMiles ?? 0) - (a.rangeMiles ?? 0),
      )[0];
      items.push({
        label: "Longest electric range",
        vehicle: longest,
        detail: `${formatNumber(longest.rangeMiles ?? 0)} miles`,
      });
    }

    const quickest = selected.filter((vehicle) => vehicle.zeroTo62 !== null);
    if (quickest.length === selected.length) {
      const fastest = [...quickest].sort(
        (a, b) => (a.zeroTo62 ?? 99) - (b.zeroTo62 ?? 99),
      )[0];
      items.push({
        label: "Quickest 0–62 mph",
        vehicle: fastest,
        detail: `${fastest.zeroTo62?.toFixed(1)} seconds`,
      });
    }

    const mostSeats = [...selected].sort((a, b) => b.seats - a.seats)[0];
    if (selected.some((vehicle) => vehicle.seats !== mostSeats.seats)) {
      items.push({
        label: "Most seats",
        vehicle: mostSeats,
        detail: `${mostSeats.seats} seats`,
      });
    }

    const longestWarranty = [...selected].sort((a, b) => b.warrantyYears - a.warrantyYears)[0];
    if (selected.some((vehicle) => vehicle.warrantyYears !== longestWarranty.warrantyYears)) {
      items.push({
        label: "Longest warranty",
        vehicle: longestWarranty,
        detail: `${longestWarranty.warrantyYears} years`,
      });
    }

    return items.slice(0, 4);
  }, [selected]);

  return (
    <div>
      <div className="border border-line bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Your comparison</p>
            <p className="mt-1 text-sm text-graphite">
              Choose two or three cars. Specifications come from the reference catalogue.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-xs text-graphite underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-accent"
          >
            <Reset /> Reset
          </button>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((vehicle) => (
            <div key={vehicle.id} className="border border-line bg-paper">
              <div className="relative aspect-[16/10] bg-fog">
                <Image
                  src={vehicle.image}
                  alt={vehicle.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-2 top-2 bg-paper/95 px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.1em] text-graphite backdrop-blur">
                  {vehicle.fuelType}
                </span>
                <button
                  type="button"
                  onClick={() => removeVehicle(vehicle.id)}
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-ink/80 text-paper transition-colors hover:bg-accent"
                  aria-label={`Remove ${vehicleName(vehicle.manufacturer, vehicle.model)} from the comparison`}
                >
                  <Close className="h-4 w-4" />
                </button>
              </div>
              <div className="p-3.5">
                <p className="text-sm font-semibold leading-snug text-ink">
                  {vehicleName(vehicle.manufacturer, vehicle.model)}
                </p>
                <p className="mt-0.5 line-clamp-1 text-[0.6875rem] text-graphite">
                  {vehicle.variant}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm tabular-nums text-ink">
                    {formatCurrency(vehicle.priceFrom)}
                  </span>
                  {vehicle.reviewSlug ? (
                    <Link
                      href={`/reviews/${vehicle.reviewSlug}`}
                      className="text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-accent-deep hover:text-accent"
                    >
                      Read review
                    </Link>
                  ) : (
                    <span className="font-mono text-[0.5rem] uppercase tracking-[0.08em] text-graphite">
                      Reference
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}

          {selected.length < MAX_CARS ? (
            <button
              type="button"
              onClick={() => setPickerOpen((open) => !open)}
              className="flex min-h-[210px] flex-col items-center justify-center gap-2 border border-dashed border-ink/20 bg-paper/60 p-5 text-center transition-colors hover:border-ink/50 hover:bg-paper"
              aria-expanded={pickerOpen}
            >
              <span className="flex h-9 w-9 items-center justify-center border border-ink/20 text-ink">
                <Plus />
              </span>
              <span className="text-sm font-medium text-ink">
                {selected.length === 0 ? "Add your first car" : "Add another car"}
              </span>
              <span className="text-[0.6875rem] text-graphite">
                {selected.length} of {MAX_CARS} selected
              </span>
            </button>
          ) : (
            <div className="flex min-h-[210px] flex-col items-center justify-center gap-1 border border-line bg-paper-deep/60 p-5 text-center">
              <p className="text-sm font-medium text-ink">Three cars selected</p>
              <p className="max-w-[220px] text-[0.6875rem] leading-relaxed text-graphite">
                Remove one to swap it for another. Three is the limit for a readable table.
              </p>
            </div>
          )}
        </div>

        {selected.length < 2 ? (
          <div className="mt-5 border-t border-line pt-4">
            <p className="text-sm text-graphite">
              Add at least two cars to see the comparison table.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {quickStarts.map((start) => (
                <button
                  key={start.label}
                  type="button"
                  onClick={() => {
                    setSelectedIds(start.ids);
                    setPickerOpen(false);
                  }}
                  className="border border-ink/15 px-3 py-1.5 text-[0.6875rem] font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                >
                  {start.label}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        {pickerOpen ? (
          <div className="mt-5 border-t border-line pt-4">
            <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
              <label className="block">
                <span className="field-label">Find a vehicle</span>
                <span className="flex items-center gap-2 border-b border-ink/25 focus-within:border-accent">
                  <Search className="shrink-0 text-graphite" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by manufacturer, model or body type…"
                    className="w-full bg-transparent py-2.5 text-sm text-ink placeholder:text-graphite/60 focus:outline-none"
                    aria-label="Search the vehicle catalogue"
                  />
                </span>
              </label>
              <label className="block sm:w-52">
                <span className="field-label">Sort list by</span>
                <span className="relative block">
                  <select
                    value={sortKey}
                    onChange={(event) => setSortKey(event.target.value as SortKey)}
                    className="field-select py-2 text-sm"
                  >
                    <option value="price">Price: low to high</option>
                    <option value="power">Power: high to low</option>
                    <option value="range">Electric range</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-graphite" />
                </span>
              </label>
            </div>

            <ul className="mt-4 max-h-[320px] overflow-y-auto border border-line">
              {filtered.length ? (
                filtered.map((vehicle) => {
                  const already = selectedIds.includes(vehicle.id);
                  return (
                    <li key={vehicle.id} className="border-b border-line last:border-b-0">
                      <button
                        type="button"
                        onClick={() => addVehicle(vehicle.id)}
                        disabled={already || selectedIds.length >= MAX_CARS}
                        className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                          already
                            ? "cursor-default bg-paper-deep/70"
                            : "hover:bg-paper-deep disabled:cursor-not-allowed disabled:opacity-50"
                        }`}
                      >
                        <span className="relative h-10 w-14 shrink-0 overflow-hidden bg-fog">
                          <Image
                            src={vehicle.image}
                            alt=""
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.8125rem] font-medium text-ink">
                            {vehicleName(vehicle.manufacturer, vehicle.model)}
                          </span>
                          <span className="block truncate text-[0.6875rem] text-graphite">
                            {vehicle.variant} · {vehicle.bodyType} · {vehicle.fuelType}
                          </span>
                        </span>
                        <span className="shrink-0 text-right text-[0.75rem] tabular-nums text-ink">
                          {formatCurrency(vehicle.priceFrom)}
                        </span>
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center border ${
                            already ? "border-ink bg-ink text-paper" : "border-ink/20 text-graphite"
                          }`}
                          aria-hidden="true"
                        >
                          {already ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    </li>
                  );
                })
              ) : (
                <li className="px-4 py-8 text-center text-sm text-graphite">
                  No cars match “{query}”. Try a manufacturer or model name.
                </li>
              )}
            </ul>
            <p className="mt-2 text-[0.6875rem] text-graphite">
              {filtered.length} vehicles in the catalogue · {selected.length} selected
            </p>
          </div>
        ) : null}

        {notice ? (
          <p className="mt-3 border-l-2 border-accent pl-3 text-xs text-accent-deep" role="status">
            {notice}
          </p>
        ) : null}
      </div>

      {selected.length >= 2 ? (
        <>
          <div className="mt-8 overflow-hidden border border-line bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <caption className="sr-only">
                  Specification comparison of the selected vehicles
                </caption>
                <thead>
                  <tr className="border-b border-ink/20">
                    <th
                      scope="col"
                      className="sticky left-0 z-10 min-w-[150px] border-r border-line bg-paper px-3 py-4 text-left sm:px-4"
                    >
                      <span className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                        Specification
                      </span>
                    </th>
                    {selected.map((vehicle) => (
                      <th
                        key={vehicle.id}
                        scope="col"
                        className="min-w-[190px] bg-paper px-3 py-4 text-left sm:px-4"
                      >
                        <span className="block text-[0.8125rem] font-semibold leading-snug text-ink">
                          {vehicleName(vehicle.manufacturer, vehicle.model)}
                        </span>
                        <span className="mt-0.5 block text-[0.625rem] font-normal text-graphite">
                          {vehicle.year} · {vehicle.variant}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <SpecRowView key={row.label} row={row} selected={selected} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
            &ldquo;Best&rdquo; marks the strongest figure in this comparison on that individual
            measure — lowest price, largest boot, longest range and so on. It is not an overall
            verdict. A car can lead one row and trail another.
          </p>

          {highlights.length ? (
            <section className="mt-8" aria-labelledby="which-suits">
              <div className="mb-4 flex items-end justify-between gap-4 border-t border-ink/20 pt-4">
                <div>
                  <p className="eyebrow mb-1">Neutral guidance</p>
                  <h2 id="which-suits" className="text-xl font-semibold sm:text-2xl">
                    Which suits what
                  </h2>
                </div>
              </div>
              <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {highlights.map((highlight) => (
                  <div key={highlight.label} className="bg-paper p-4 sm:p-5">
                    <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                      {highlight.label}
                    </p>
                    <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">
                      {vehicleName(highlight.vehicle.manufacturer, highlight.vehicle.model)}
                    </p>
                    <p className="mt-0.5 text-xs text-graphite">{highlight.detail}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
                These are starting points, not recommendations. The right car depends on your
                parking, mileage, budget and what you need it to carry. Check insurance, finance
                and running costs for the exact variant before deciding.
              </p>
            </section>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/tools/car-finder" className="btn-primary">
              Find more cars <ArrowRight />
            </Link>
            <Link href="/tools/running-cost-calculator" className="btn-outline">
              Estimate running costs
            </Link>
            <Link href="/reviews" className="btn-ghost">
              Read the reviews
            </Link>
          </div>
        </>
      ) : (
        <div className="mt-8 border border-line bg-paper-deep/40 p-8 text-center">
          <p className="font-serif text-lg text-ink">Two cars. One clear table.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-graphite">
            Add a second vehicle above and the comparison will build itself, row by row, with
            the strongest figure on each measure highlighted.
          </p>
        </div>
      )}

      <p className="mt-6 border-t border-line pt-4 text-[0.6875rem] leading-relaxed text-graphite">
        Reference catalogue of current UK models, not dealer stock or live pricing. Prices are
        indicative manufacturer list prices; specifications are manufacturer-published figures,
        rounded for comparison. Insurance groups, real-world economy and availability vary.
        Verify the exact variant with the manufacturer before buying.
      </p>
    </div>
  );
}
