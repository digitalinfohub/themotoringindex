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
import { estimateResidualValue } from "@/lib/calc";

type Profile = "strong" | "typical" | "weak";

const profileRates: Record<Profile, number> = {
  strong: 0.86,
  typical: 0.8,
  weak: 0.72,
};

const fuelAdjustment: Record<string, number> = {
  petrol: 0,
  hybrid: 0.01,
  electric: -0.02,
};

const defaults = {
  price: 25000,
  age: 3,
  keep: 3,
  mileage: 10000,
  profile: "typical" as Profile,
  fuel: "petrol",
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export function DepreciationCalculator() {
  const [price, setPrice] = useState(defaults.price);
  const [age, setAge] = useState(defaults.age);
  const [keep, setKeep] = useState(defaults.keep);
  const [mileage, setMileage] = useState(defaults.mileage);
  const [profile, setProfile] = useState<Profile>(defaults.profile);
  const [fuel, setFuel] = useState(defaults.fuel);

  const result = useMemo(() => {
    const newPrice = Math.max(0, price);
    const currentAge = Math.max(0, age);
    const yearsToKeep = Math.max(0, keep);
    const annualMileage = Math.max(0, mileage);

    const retention = clamp(
      profileRates[profile] + (fuelAdjustment[fuel] ?? 0),
      0.55,
      0.92,
    );

    const valueNow = estimateResidualValue(
      newPrice,
      currentAge,
      annualMileage,
      retention,
    );
    const futureValue = estimateResidualValue(
      newPrice,
      currentAge + yearsToKeep,
      annualMileage,
      retention,
    );

    const lost = Math.max(0, valueNow - futureValue);
    const monthlyCost = yearsToKeep > 0 ? lost / (yearsToKeep * 12) : 0;
    const retainedOfNew = newPrice > 0 ? (futureValue / newPrice) * 100 : 0;
    const retainedOfNow = valueNow > 0 ? (futureValue / valueNow) * 100 : 0;

    const horizon = Math.min(8, Math.max(6, Math.ceil(yearsToKeep)));
    const projection = Array.from({ length: horizon + 1 }, (_, offset) => {
      const projectedAge = currentAge + offset;
      const value = estimateResidualValue(
        newPrice,
        projectedAge,
        annualMileage,
        retention,
      );
      return { offset, age: projectedAge, value };
    });

    const projectionWithLoss = projection.map((row, index) => ({
      ...row,
      annualLoss:
        index === 0 ? 0 : Math.max(0, projection[index - 1].value - row.value),
    }));

    return {
      newPrice,
      currentAge,
      yearsToKeep,
      annualMileage,
      retention,
      valueNow,
      futureValue,
      lost,
      monthlyCost,
      retainedOfNew,
      retainedOfNow,
      projectionWithLoss,
    };
  }, [price, age, keep, mileage, profile, fuel]);

  const reset = () => {
    setPrice(defaults.price);
    setAge(defaults.age);
    setKeep(defaults.keep);
    setMileage(defaults.mileage);
    setProfile(defaults.profile);
    setFuel(defaults.fuel);
  };

  const empty = result.newPrice <= 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <div className="border border-line bg-white p-5 sm:p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="eyebrow">The car and the plan</p>
          <ResetButton onClick={reset} />
        </div>

        <div className="space-y-6">
          <NumberField
            label="Price when new"
            value={price}
            onChange={setPrice}
            prefix="£"
            min={0}
            step={500}
            hint="The list price when the car was new. For a used car, use the new price of that model rather than what you paid."
          />
          <div className="grid grid-cols-2 gap-4">
            <NumberField
              label="Current age"
              value={age}
              onChange={setAge}
              min={0}
              max={20}
              step={1}
              suffix="years"
            />
            <NumberField
              label="Years to keep"
              value={keep}
              onChange={setKeep}
              min={0}
              max={10}
              step={1}
              suffix="years"
            />
          </div>
          <RangeField
            label="Annual mileage"
            value={mileage}
            onChange={setMileage}
            min={2000}
            max={30000}
            step={500}
            format={(value) => `${formatNumber(value)} mi`}
            hint="Higher annual mileage usually reduces values, especially above about 12,000 miles a year."
          />
          <SelectField
            label="Value retention profile"
            value={profile}
            onChange={(value) => setProfile(value as Profile)}
            options={[
              { value: "strong", label: "Strong — desirable or limited supply" },
              { value: "typical", label: "Typical — mainstream model" },
              { value: "weak", label: "Weak — heavy supply or old model" },
            ]}
            hint="An editorial assumption, not a market forecast."
          />
          <SelectField
            label="Fuel type"
            value={fuel}
            onChange={setFuel}
            options={[
              { value: "petrol", label: "Petrol" },
              { value: "hybrid", label: "Hybrid" },
              { value: "electric", label: "Electric" },
            ]}
            hint="Electric retention is treated as more uncertain, not automatically worse."
          />
        </div>

        <p className="mt-7 border-t border-line pt-4 text-xs leading-relaxed text-graphite">
          No live market data or valuation API is connected. The result is a modelled guide,
          not a trade or private sale valuation.
        </p>
      </div>

      <div className="space-y-5">
        <ResultPanel>
          <ResultHero
            label={
              result.yearsToKeep === 0
                ? "Estimated value today"
                : `Estimated value in ${result.yearsToKeep} ${
                    result.yearsToKeep === 1 ? "year" : "years"
                  }`
            }
            value={empty ? "—" : formatCurrency(result.futureValue)}
            suffix={empty ? undefined : "modelled value"}
            note={
              empty
                ? "Enter a price when new to see an estimate."
                : `At an assumed ${formatNumber(
                    result.retention * 100,
                    1,
                  )}% annual retention, from an estimated ${formatCurrency(
                    result.valueNow,
                  )} today.`
            }
          />
          <ResultRows
            className="mt-6"
            rows={[
              {
                label: "Estimated value today",
                value: formatCurrency(result.valueNow),
                hint: `Based on age ${formatNumber(result.currentAge)} and ${formatNumber(
                  result.annualMileage,
                )} miles a year`,
              },
              {
                label: "Estimated value at the end",
                value: formatCurrency(result.futureValue),
                emphasis: true,
              },
              {
                label: "Value lost over the period",
                value: formatCurrency(result.lost),
              },
              {
                label: "Average monthly depreciation",
                value: `${formatCurrency(result.monthlyCost)}/mo`,
              },
              {
                label: "Value retained vs new",
                value: `${formatNumber(result.retainedOfNew, 1)}%`,
              },
              {
                label: "Value retained from today",
                value: `${formatNumber(result.retainedOfNow, 1)}%`,
              },
            ]}
          />
          <ToolNote tone="dark">
            Depreciation is a model, not a market valuation. Model updates, specification,
            service history, condition, local demand and the wider used market can move values
            well away from this estimate. Do not use it as the basis for a finance settlement or
            an insurance claim.
          </ToolNote>
        </ResultPanel>

        <div className="border border-line bg-white">
          <div className="border-b border-line p-5">
            <p className="eyebrow">Year-by-year projection</p>
            <p className="mt-1 text-sm leading-relaxed text-graphite">
              Modelled value at each year, holding the same mileage and retention assumption.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="table-spec min-w-[420px]">
              <caption className="sr-only">
                Estimated vehicle value and annual depreciation by year
              </caption>
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Age</th>
                  <th scope="col">Estimated value</th>
                  <th scope="col">Loss in year</th>
                </tr>
              </thead>
              <tbody>
                {result.projectionWithLoss.map((row) => (
                  <tr key={row.offset}>
                    <td>
                      <span className="font-medium text-ink">
                        {row.offset === 0 ? "Now" : `+${row.offset} yr`}
                      </span>
                    </td>
                    <td>{formatNumber(row.age)}</td>
                    <td>
                      <div className="flex items-center gap-3">
                        <span
                          className="hidden h-1.5 w-20 shrink-0 bg-ink/10 sm:block"
                          aria-hidden="true"
                        >
                          <span
                            className="block h-full bg-ink/70"
                            style={{
                              width: `${
                                result.newPrice > 0
                                  ? Math.max(3, (row.value / result.newPrice) * 100)
                                  : 0
                              }%`,
                            }}
                          />
                        </span>
                        <span className="font-medium text-ink">
                          {formatCurrency(row.value)}
                        </span>
                      </div>
                    </td>
                    <td>{row.offset === 0 ? "—" : formatCurrency(row.annualLoss)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <StatGrid
          items={[
            {
              label: "Value today",
              value: formatCurrency(result.valueNow),
              note: "modelled",
            },
            {
              label: "Monthly cost",
              value: formatCurrency(result.monthlyCost),
              note: "average over the period",
            },
            {
              label: "Retained",
              value: `${formatNumber(result.retainedOfNew, 0)}%`,
              note: "of the new price",
            },
          ]}
        />

        <div className="border border-line bg-paper-deep/50 p-5">
          <p className="eyebrow mb-2">Why the first years cost most</p>
          <p className="text-sm leading-relaxed text-graphite">
            New cars lose the largest share of their value in the first two to three years, then
            the rate usually flattens. A car that is already three years old has taken the
            steepest part of the curve; the cost of owning it for the next three years is often
            lower than buying new and doing the same.
          </p>
        </div>
      </div>
    </div>
  );
}
