"use client";

import { useMemo, useState } from "react";
import {
  NumberField,
  RangeField,
  SelectField,
  ResetButton,
} from "@/components/tools/fields";
import {
  ResultHero,
  ResultPanel,
  ResultRows,
  StatGrid,
  ToolNote,
} from "@/components/tools/results";
import { formatCurrency, formatNumber } from "@/lib/format";
import { milesToCost } from "@/lib/calc";
import { ukReference } from "@/lib/site";

const defaults: {
  fuel: string;
  price: number;
  distance: number;
  mpg: number;
  annualMileage: number;
} = {
  fuel: "petrol",
  price: ukReference.petrolPpl,
  distance: 250,
  mpg: 45,
  annualMileage: 10000,
};

export function FuelCostCalculator() {
  const [fuel, setFuel] = useState(defaults.fuel);
  const [price, setPrice] = useState(defaults.price);
  const [distance, setDistance] = useState(defaults.distance);
  const [mpg, setMpg] = useState(defaults.mpg);
  const [annualMileage, setAnnualMileage] = useState(defaults.annualMileage);

  const result = useMemo(() => {
    const safeDistance = Math.max(0, distance);
    const safeAnnual = Math.max(0, annualMileage);
    const safeMpg = Math.max(0, mpg);
    const safePrice = Math.max(0, price);

    const litres = safeMpg > 0 ? safeDistance / (safeMpg * 4.54609) : 0;
    const journeyCost = milesToCost(safeDistance, safePrice, safeMpg);
    const pencePerMile = safeDistance > 0 ? (journeyCost / safeDistance) * 100 : 0;
    const annualLitres = safeMpg > 0 ? safeAnnual / (safeMpg * 4.54609) : 0;
    const annualCost = milesToCost(safeAnnual, safePrice, safeMpg);
    const journeyAtHigherPrice = milesToCost(
      safeDistance,
      safePrice + 10,
      safeMpg,
    );

    return {
      safeDistance,
      safeAnnual,
      safeMpg,
      safePrice,
      litres,
      journeyCost,
      pencePerMile,
      annualLitres,
      annualCost,
      journeyAtHigherPrice,
    };
  }, [distance, mpg, price, annualMileage]);

  const reset = () => {
    setFuel(defaults.fuel);
    setPrice(defaults.price);
    setDistance(defaults.distance);
    setMpg(defaults.mpg);
    setAnnualMileage(defaults.annualMileage);
  };

  const handleFuel = (value: string) => {
    setFuel(value);
    setPrice(value === "diesel" ? ukReference.dieselPpl : ukReference.petrolPpl);
  };

  const invalidEconomy = mpg <= 0;
  const shown = !invalidEconomy && result.safeDistance > 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <div className="border border-line bg-white p-5 sm:p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="eyebrow">Your journey and car</p>
          <ResetButton onClick={reset} />
        </div>

        <div className="space-y-6">
          <SelectField
            label="Fuel type"
            value={fuel}
            onChange={handleFuel}
            options={[
              { value: "petrol", label: "Petrol (E10)" },
              { value: "diesel", label: "Diesel (B7)" },
            ]}
            hint="Selecting a fuel resets the price to the current UK average. It remains editable."
          />
          <NumberField
            label="Fuel price"
            value={price}
            onChange={setPrice}
            suffix="p / litre"
            min={0}
            max={400}
            step={0.1}
            hint="Use the price at the forecourt you actually use, not a headline national average."
          />
          <NumberField
            label="Journey distance"
            value={distance}
            onChange={setDistance}
            suffix="miles"
            min={0}
            max={2000}
            step={1}
            hint="A single trip, a weekend away or your weekly commute — your choice."
          />
          <NumberField
            label="Fuel economy"
            value={mpg}
            onChange={setMpg}
            suffix="mpg"
            min={0}
            max={150}
            step={0.1}
            hint="The car's real-world mpg, not the official test figure if you know it differs."
            error={invalidEconomy ? "Enter an economy above zero to calculate a cost." : undefined}
          />
          <RangeField
            label="Annual mileage"
            value={annualMileage}
            onChange={setAnnualMileage}
            min={2000}
            max={30000}
            step={500}
            format={(value) => `${formatNumber(value)} mi`}
            hint="Used to estimate a full year at the same price and economy."
          />
        </div>

        <div className="mt-7 border-t border-line pt-4">
          <p className="text-xs leading-relaxed text-graphite">
            Default prices are UK station averages from {ukReference.lastChecked}. They change
            weekly; edit them to reflect what you actually pay.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <ResultPanel>
          <ResultHero
            label="Estimated journey fuel cost"
            value={shown ? formatCurrency(result.journeyCost, { decimals: 2 }) : "—"}
            suffix={
              shown ? `for ${formatNumber(result.safeDistance)} miles` : undefined
            }
            note={
              invalidEconomy
                ? "Enter a fuel economy above zero to see a cost."
                : shown
                  ? `${formatNumber(result.litres, 1)} litres at ${formatNumber(
                      result.safePrice,
                      1,
                    )}p per litre.`
                  : "Add a journey distance to see a cost."
            }
          />
          <ResultRows
            className="mt-6"
            rows={[
              { label: "Fuel used", value: `${formatNumber(result.litres, 1)} L` },
              { label: "Fuel price", value: `${formatNumber(result.safePrice, 1)}p / L` },
              {
                label: "Cost per mile",
                value: `${formatNumber(result.pencePerMile, 1)}p`,
                emphasis: true,
              },
              {
                label: "Journey cost if fuel rises 10p/L",
                value: shown
                  ? formatCurrency(result.journeyAtHigherPrice, { decimals: 2 })
                  : "—",
                hint: "A simple sensitivity check",
              },
              { label: "Annual mileage", value: `${formatNumber(result.safeAnnual)} mi` },
              {
                label: "Estimated annual fuel cost",
                value: formatCurrency(result.annualCost),
                emphasis: true,
              },
            ]}
          />
          <ToolNote tone="dark">
            Fuel prices are averages on {ukReference.lastChecked} and are editable. Real economy
            varies with driving style, load, weather and tyre pressure. This is an estimate of
            fuel cost only — not a quote or a full cost of ownership.
          </ToolNote>
        </ResultPanel>

        <StatGrid
          items={[
            {
              label: "Journey",
              value: shown
                ? formatCurrency(result.journeyCost, { decimals: 2 })
                : "—",
              note: "fuel only",
            },
            {
              label: "Per mile",
              value: `${formatNumber(result.pencePerMile, 1)}p`,
              note: "at this economy and price",
            },
            {
              label: "Per year",
              value: formatCurrency(result.annualCost),
              note: "same price all year",
            },
          ]}
        />

        <div className="border border-line bg-white p-5 sm:p-6">
          <p className="eyebrow mb-3">Reference price</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm text-graphite">
                UK average {fuel === "diesel" ? "diesel" : "petrol"}, {ukReference.lastChecked}
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-ink">
                {formatNumber(
                  fuel === "diesel" ? ukReference.dieselPpl : ukReference.petrolPpl,
                  1,
                )}
                p <span className="text-sm font-normal text-graphite">/ litre</span>
              </p>
            </div>
            <p className="max-w-[220px] text-[0.6875rem] leading-relaxed text-graphite">
              {ukReference.fuelSources}
            </p>
          </div>
          <div className="mt-4 border-t border-line pt-3">
            <p className="text-xs leading-relaxed text-graphite">
              Annual cost assumes every mile is driven at the economy entered. Short cold-start
              trips typically use considerably more fuel than a steady motorway run.
            </p>
          </div>
        </div>

        <div className="border border-line bg-paper-deep/50 p-5">
          <p className="eyebrow mb-2">Working out pence per mile</p>
          <p className="text-sm leading-relaxed text-graphite">
            {formatNumber(result.safeDistance)} miles ÷{" "}
            {formatNumber(result.safeMpg, 1)} mpg ={" "}
            {formatNumber(result.litres, 1)} imperial gallons. Multiply by 4.54609 to get litres,
            then multiply by the price per litre. The result is the fuel cost of the journey; it
            excludes wear, depreciation, parking and tolls.
          </p>
        </div>
      </div>
    </div>
  );
}
