"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { manufacturers, vehicles } from "@/lib/vehicles";
import { clamp, formatCurrency, formatNumber, vehicleName } from "@/lib/format";
import { ArrowRight, Check, Info, Reset } from "@/components/ui/icons";

const CURRENT_YEAR = 2026;

const conditions = [
  { value: "Excellent", label: "Excellent", factor: 1.07, note: "Immaculate, full history, no visible wear" },
  { value: "Good", label: "Good", factor: 1, note: "Well maintained, minor wear expected for age" },
  { value: "Fair", label: "Fair", factor: 0.88, note: "Visible wear, some repairs likely" },
  { value: "Poor", label: "Poor", factor: 0.72, note: "Significant damage or unknown history" },
] as const;

const fuelOptions = ["Petrol", "Diesel", "Hybrid", "Plug-in hybrid", "Electric"];
const transmissionOptions = ["Manual", "Automatic"];

const defaultVehicle =
  vehicles.find((vehicle) => vehicle.id === "toyota-yaris") ?? vehicles[0];

function vehiclesFor(manufacturer: string) {
  return vehicles.filter((vehicle) => vehicle.manufacturer === manufacturer);
}

export function ValuationEstimator() {
  const [manufacturer, setManufacturer] = useState(defaultVehicle.manufacturer);
  const [vehicleId, setVehicleId] = useState(defaultVehicle.id);
  const [year, setYear] = useState(2021);
  const [mileage, setMileage] = useState(34000);
  const [fuel, setFuel] = useState<string>(defaultVehicle.fuelType);
  const [transmission, setTransmission] = useState<string>(defaultVehicle.transmission);
  const [condition, setCondition] = useState<(typeof conditions)[number]["value"]>("Good");

  const models = useMemo(() => vehiclesFor(manufacturer), [manufacturer]);
  const vehicle = useMemo(
    () => vehicles.find((item) => item.id === vehicleId) ?? models[0] ?? null,
    [vehicleId, models],
  );

  const selectManufacturer = (value: string) => {
    setManufacturer(value);
    const first = vehiclesFor(value)[0];
    if (first) {
      setVehicleId(first.id);
      setFuel(first.fuelType);
      setTransmission(first.transmission);
    }
  };

  const selectModel = (value: string) => {
    setVehicleId(value);
    const next = vehicles.find((item) => item.id === value);
    if (next) {
      setFuel(next.fuelType);
      setTransmission(next.transmission);
    }
  };

  const reset = () => {
    setManufacturer(defaultVehicle.manufacturer);
    setVehicleId(defaultVehicle.id);
    setYear(2021);
    setMileage(34000);
    setFuel(defaultVehicle.fuelType);
    setTransmission(defaultVehicle.transmission);
    setCondition("Good");
  };

  const result = useMemo(() => {
    if (!vehicle) return null;

    const safeMileage = clamp(Math.round(mileage), 0, 400000);
    const safeYear = clamp(Math.round(year), 2005, CURRENT_YEAR);
    const age = clamp(CURRENT_YEAR - safeYear, 0, 21);

    // Retention curve: a steep first-year fall, then a slower compound decline.
    const retention =
      age === 0 ? 0.9 : Math.max(0.18, 0.82 * Math.pow(0.89, age - 1));

    const expectedMileage = age === 0 ? 1000 : Math.max(5000, age * 8000);
    const mileageDelta = safeMileage - expectedMileage;
    const mileageFactor = clamp(1 - (mileageDelta / 1000) * 0.006, 0.72, 1.06);

    const conditionConfig =
      conditions.find((item) => item.value === condition) ?? conditions[1];
    const conditionFactor = conditionConfig.factor;

    const mismatch = fuel !== vehicle.fuelType || transmission !== vehicle.transmission;
    const base = vehicle.priceFrom;
    const mid = Math.max(400, base * retention * mileageFactor * conditionFactor);
    const uncertainty = mismatch ? 0.16 : 0.1;
    const low = Math.max(300, Math.round((mid * (1 - uncertainty)) / 50) * 50);
    const high = Math.max(low + 100, Math.round((mid * (1 + uncertainty)) / 50) * 50);

    return {
      age,
      safeMileage,
      retention,
      expectedMileage,
      mileageFactor,
      conditionFactor,
      mismatch,
      base,
      low,
      high,
      lossFromNew: Math.max(0, base - mid),
    };
  }, [vehicle, year, mileage, fuel, transmission, condition]);

  return (
    <div>
      <div className="mb-6 flex gap-3 border border-line bg-paper-deep/60 p-4 sm:p-5">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        <div>
          <p className="text-sm font-semibold text-ink">
            A guidance range, not a verified market valuation.
          </p>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-graphite">
            No valuation API is connected to this build, so we do not show live or guaranteed
            market prices. The range below is modelled from the reference catalogue and the
            assumptions are shown in full. A dealer, auction result or professional inspection
            can produce a materially different figure.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <p className="eyebrow">Your car</p>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs text-graphite underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-accent"
            >
              <Reset /> Reset
            </button>
          </div>

          <div className="space-y-6">
            <label className="block">
              <span className="field-label">Manufacturer</span>
              <span className="relative block">
                <select
                  value={manufacturer}
                  onChange={(event) => selectManufacturer(event.target.value)}
                  className="field-select"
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
              <span className="field-label">Model</span>
              <span className="relative block">
                <select
                  value={vehicle?.id ?? ""}
                  onChange={(event) => selectModel(event.target.value)}
                  className="field-select"
                >
                  {models.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.model} — {item.variant}
                    </option>
                  ))}
                </select>
              </span>
              {vehicle ? (
                <span className="field-hint">
                  Reference variant: {vehicle.bodyType}, {vehicle.fuelType},{" "}
                  {vehicle.transmission.toLowerCase()}.
                </span>
              ) : null}
            </label>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="field-label">Year</span>
                <span className="relative block">
                  <select
                    value={year}
                    onChange={(event) => setYear(Number(event.target.value))}
                    className="field-select"
                  >
                    {Array.from({ length: 12 }, (_, index) => CURRENT_YEAR - index).map(
                      (option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ),
                    )}
                  </select>
                </span>
              </label>
              <label className="block">
                <span className="field-label">Mileage</span>
                <span className="flex items-baseline gap-1.5 border-b border-ink/25 focus-within:border-accent">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    max={400000}
                    step={1000}
                    value={mileage}
                    onChange={(event) =>
                      setMileage(event.target.value === "" ? 0 : Number(event.target.value))
                    }
                    className="w-full bg-transparent py-2.5 text-[1.0625rem] tabular-nums text-ink focus:outline-none"
                  />
                  <span className="text-sm text-graphite">miles</span>
                </span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block">
                <span className="field-label">Fuel type</span>
                <span className="relative block">
                  <select
                    value={fuel}
                    onChange={(event) => setFuel(event.target.value)}
                    className="field-select"
                  >
                    {fuelOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
              <label className="block">
                <span className="field-label">Transmission</span>
                <span className="relative block">
                  <select
                    value={transmission}
                    onChange={(event) => setTransmission(event.target.value)}
                    className="field-select"
                  >
                    {transmissionOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </span>
              </label>
            </div>

            <fieldset>
              <legend className="field-label">Condition</legend>
              <div className="grid grid-cols-2 gap-2">
                {conditions.map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer border px-3 py-2.5 transition-colors focus-within:ring-2 focus-within:ring-accent focus-within:ring-offset-2 ${
                      condition === option.value
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-paper text-ink hover:border-ink/50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="condition"
                      value={option.value}
                      checked={condition === option.value}
                      onChange={() => setCondition(option.value)}
                      className="sr-only"
                    />
                    <span className="block text-[0.8125rem] font-medium">{option.label}</span>
                    <span
                      className={`mt-0.5 block text-[0.625rem] leading-snug ${
                        condition === option.value ? "text-paper/60" : "text-graphite"
                      }`}
                    >
                      {option.note}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {result?.mismatch ? (
              <p className="border-l-2 border-accent pl-3 text-xs leading-relaxed text-accent-deep">
                The fuel type or transmission you selected differs from the reference variant.
                The guide is based on the reference variant and uses a wider range to reflect
                that uncertainty.
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-5">
          <div className="border border-ink/12 bg-ink p-6 text-paper sm:p-8">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-paper/50">
              Indicative guide range
            </p>
            {result ? (
              <>
                <p className="mt-3 font-sans text-[2rem] font-semibold leading-none tabular-nums text-paper sm:text-[2.75rem]">
                  {formatCurrency(result.low)}
                  <span className="mx-2 text-paper/35">–</span>
                  {formatCurrency(result.high)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-paper/60">
                  A modelled range for a {year}{" "}
                  {vehicle ? vehicleName(vehicle.manufacturer, vehicle.model) : "vehicle"} with{" "}
                  {formatNumber(result.safeMileage)} miles in {condition.toLowerCase()} condition.
                  Not an offer, a guarantee or a professional valuation.
                </p>
                <dl className="mt-6 divide-y divide-paper/10">
                  {[
                    {
                      label: "Reference list price",
                      value: formatCurrency(result.base),
                      hint: "Current catalogue price for the reference variant",
                    },
                    {
                      label: "Age of vehicle",
                      value: result.age === 0 ? "Nearly new" : `${result.age} year${result.age === 1 ? "" : "s"}`,
                    },
                    {
                      label: "Retention applied",
                      value: `${Math.round(result.retention * 100)}% of list`,
                    },
                    {
                      label: "Mileage adjustment",
                      value: `${result.mileageFactor >= 1 ? "+" : ""}${Math.round(
                        (result.mileageFactor - 1) * 100,
                      )}%`,
                      hint: `Assumes about ${formatNumber(result.expectedMileage)} miles for a car this age`,
                    },
                    {
                      label: "Condition adjustment",
                      value: `${result.conditionFactor >= 1 ? "+" : ""}${Math.round(
                        (result.conditionFactor - 1) * 100,
                      )}%`,
                    },
                    {
                      label: "Gap to reference list price",
                      value: formatCurrency(result.lossFromNew),
                      hint: "For context only; not the original price paid",
                    },
                  ].map((row) => (
                    <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
                      <dt className="text-sm text-paper/60">
                        {row.label}
                        {row.hint ? (
                          <span className="mt-0.5 block text-[0.6875rem] text-paper/35">
                            {row.hint}
                          </span>
                        ) : null}
                      </dt>
                      <dd className="shrink-0 text-right text-sm tabular-nums text-paper/90">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex gap-2.5 border-t border-paper/15 pt-4 text-[0.6875rem] leading-relaxed text-paper/45">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    Real valuations depend on history, specification, colour, local demand,
                    trade prices and negotiation. Treat this as a starting question, not an
                    answer.
                  </span>
                </p>
              </>
            ) : (
              <p className="mt-3 text-sm text-paper/60">
                Choose a manufacturer and model to see an indicative range.
              </p>
            )}
          </div>

          <div className="border border-line bg-white p-5">
            <p className="eyebrow mb-3">How the range is modelled</p>
            <ol className="space-y-3 text-[0.8125rem] leading-relaxed text-graphite">
              <li className="flex gap-3">
                <span className="font-mono text-[0.625rem] text-accent">01</span>
                <span>
                  Start from the reference variant&apos;s indicative list price in the
                  catalogue.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[0.625rem] text-accent">02</span>
                <span>
                  Apply a retention curve: a steep first-year fall, then a slower yearly
                  decline.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[0.625rem] text-accent">03</span>
                <span>
                  Adjust for mileage against an expected 8,000 miles a year, within limits.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-[0.625rem] text-accent">04</span>
                <span>
                  Apply a condition factor, then show a range rather than a single figure.
                </span>
              </li>
            </ol>
            <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-relaxed text-graphite">
              This is deliberately conservative and transparent. It is not a market data feed.
            </p>
          </div>

          <div className="border border-line bg-paper-deep/60 p-5">
            <p className="eyebrow mb-2">Selling or buying?</p>
            <p className="text-sm leading-relaxed text-graphite">
              Use the range to start a conversation, not to fix a price. Our selling guides explain
              how to research comparable cars and prepare for viewings.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              <Link
                href="/guides/how-to-value-your-used-car"
                className="link-arrow text-[0.625rem]"
              >
                Value a used car <ArrowRight />
              </Link>
              <Link
                href="/buying-selling/selling-a-car"
                className="link-arrow text-[0.625rem]"
              >
                Selling centre <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-4">
        {[
          "No live prices",
          "No fabricated market data",
          "Assumptions shown",
          "Nothing stored",
        ].map((item) => (
          <span key={item} className="inline-flex items-center gap-1.5 text-[0.6875rem] text-graphite">
            <Check className="text-accent" /> {item}
          </span>
        ))}
      </div>
    </div>
  );
}
