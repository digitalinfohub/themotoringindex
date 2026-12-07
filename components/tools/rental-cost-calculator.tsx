"use client";

import { useMemo, useState } from "react";
import {
  NumberField,
  ResetButton,
} from "@/components/tools/fields";
import {
  BreakdownBar,
  ResultHero,
  ResultPanel,
  ResultRows,
  StatGrid,
  ToolNote,
} from "@/components/tools/results";
import { formatCurrency, formatNumber } from "@/lib/format";

const defaults = {
  days: 7,
  dailyRate: 45,
  deposit: 250,
  insurancePerDay: 18,
  includedMiles: 700,
  estimatedMiles: 900,
  excessPence: 15,
  fuelCost: 70,
  extraFees: 0,
};

export function RentalCostCalculator() {
  const [days, setDays] = useState(defaults.days);
  const [dailyRate, setDailyRate] = useState(defaults.dailyRate);
  const [deposit, setDeposit] = useState(defaults.deposit);
  const [insurancePerDay, setInsurancePerDay] = useState(
    defaults.insurancePerDay,
  );
  const [includedMiles, setIncludedMiles] = useState(defaults.includedMiles);
  const [estimatedMiles, setEstimatedMiles] = useState(defaults.estimatedMiles);
  const [excessPence, setExcessPence] = useState(defaults.excessPence);
  const [fuelCost, setFuelCost] = useState(defaults.fuelCost);
  const [extraFees, setExtraFees] = useState(defaults.extraFees);

  const result = useMemo(() => {
    const rentalDays = Math.max(1, Math.round(days));
    const rate = Math.max(0, dailyRate);
    const cover = Math.max(0, insurancePerDay);
    const allowance = Math.max(0, includedMiles);
    const miles = Math.max(0, estimatedMiles);
    const excessRate = Math.max(0, excessPence);
    const fuel = Math.max(0, fuelCost);
    const fees = Math.max(0, extraFees);

    const hire = rentalDays * rate;
    const insurance = rentalDays * cover;
    const excessMiles = allowance > 0 ? Math.max(0, miles - allowance) : 0;
    const excessCharge = excessMiles * (excessRate / 100);
    const total = hire + insurance + excessCharge + fuel + fees;
    const perDay = total / rentalDays;
    const perMile = miles > 0 ? total / miles : 0;
    const withinAllowanceTotal = total - excessCharge;
    const unlimited = allowance === 0;

    const categories = [
      { label: "Hire charge", value: hire, color: "#121316" },
      { label: "Insurance", value: insurance, color: "#1F4D3A" },
      ...(excessCharge > 0
        ? [
            {
              label: "Excess mileage",
              value: excessCharge,
              color: "#C2462B",
            },
          ]
        : []),
      { label: "Fuel or charging", value: fuel, color: "#C9A227" },
      ...(fees > 0
        ? [{ label: "Additional fees", value: fees, color: "#8A8E95" }]
        : []),
    ].filter((category) => category.value > 0);

    return {
      rentalDays,
      hire,
      insurance,
      allowance,
      miles,
      excessMiles,
      excessCharge,
      fuel,
      fees,
      total,
      perDay,
      perMile,
      withinAllowanceTotal,
      unlimited,
      categories,
      refundableDeposit: Math.max(0, deposit),
    };
  }, [
    days,
    dailyRate,
    insurancePerDay,
    includedMiles,
    estimatedMiles,
    excessPence,
    fuelCost,
    extraFees,
    deposit,
  ]);

  const reset = () => {
    setDays(defaults.days);
    setDailyRate(defaults.dailyRate);
    setDeposit(defaults.deposit);
    setInsurancePerDay(defaults.insurancePerDay);
    setIncludedMiles(defaults.includedMiles);
    setEstimatedMiles(defaults.estimatedMiles);
    setExcessPence(defaults.excessPence);
    setFuelCost(defaults.fuelCost);
    setExtraFees(defaults.extraFees);
  };

  return (
    <div>
      <p className="sr-only" role="status" aria-live="polite">
        {`Estimated total rental cost ${formatCurrency(
          result.total,
        )}, excluding a refundable deposit of ${formatCurrency(
          result.refundableDeposit,
        )}.`}
      </p>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Your rental</p>
            <ResetButton onClick={reset} />
          </div>

          <div className="space-y-7">
            <section aria-labelledby="rental-hire">
              <h2
                id="rental-hire"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Hire and cover
              </h2>
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                <NumberField
                  label="Rental duration"
                  value={days}
                  onChange={setDays}
                  min={1}
                  max={90}
                  step={1}
                  suffix="days"
                />
                <NumberField
                  label="Daily rate"
                  value={dailyRate}
                  onChange={setDailyRate}
                  prefix="£"
                  min={0}
                  step={5}
                  hint="The base rate before insurance and extras."
                />
                <NumberField
                  label="Refundable deposit"
                  value={deposit}
                  onChange={setDeposit}
                  prefix="£"
                  min={0}
                  step={25}
                  hint="Usually held on a credit card and released after return. It is not a hire charge."
                />
                <NumberField
                  label="Insurance per day"
                  value={insurancePerDay}
                  onChange={setInsurancePerDay}
                  prefix="£"
                  min={0}
                  step={1}
                  hint="The cover offered at the desk or arranged separately."
                />
              </div>
            </section>

            <section
              aria-labelledby="rental-mileage"
              className="border-t border-line pt-6"
            >
              <h2
                id="rental-mileage"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Mileage
              </h2>
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                <NumberField
                  label="Miles included"
                  value={includedMiles}
                  onChange={setIncludedMiles}
                  min={0}
                  step={50}
                  suffix="miles"
                  hint="Enter 0 if the rate includes unlimited mileage."
                />
                <NumberField
                  label="Estimated total miles"
                  value={estimatedMiles}
                  onChange={setEstimatedMiles}
                  min={0}
                  step={50}
                  suffix="miles"
                />
                <NumberField
                  label="Excess mileage rate"
                  value={excessPence}
                  onChange={setExcessPence}
                  min={0}
                  max={200}
                  step={1}
                  suffix="p/mile"
                  hint="Charged only on miles above the included allowance."
                />
              </div>
              {result.unlimited ? (
                <p className="mt-3 text-xs text-graphite">
                  You entered 0 included miles, which is treated as unlimited mileage. No
                  excess-mileage charge applies.
                </p>
              ) : null}
            </section>

            <section
              aria-labelledby="rental-extras"
              className="border-t border-line pt-6"
            >
              <h2
                id="rental-extras"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Fuel and extras
              </h2>
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                <NumberField
                  label="Fuel or charging"
                  value={fuelCost}
                  onChange={setFuelCost}
                  prefix="£"
                  min={0}
                  step={10}
                  hint="Your estimate for the fuel or charge you will buy."
                />
                <NumberField
                  label="Additional fees"
                  value={extraFees}
                  onChange={setExtraFees}
                  prefix="£"
                  min={0}
                  step={10}
                  hint="Young-driver, additional-driver, child seat, one-way or out-of-hours fees."
                />
              </div>
            </section>
          </div>

          <p className="mt-6 border-t border-line pt-3 text-[0.625rem] leading-relaxed text-graphite">
            Rates here are illustrative inputs, not live prices. The Motoring Index does not
            check availability or act as a rental broker.
          </p>
        </div>

        <div className="space-y-5">
          <ResultPanel>
            <ResultHero
              label="Estimated total rental cost"
              value={formatCurrency(result.total)}
              suffix={`for ${result.rentalDays} day${
                result.rentalDays === 1 ? "" : "s"
              }`}
              note="Excludes the refundable deposit, which is held rather than spent."
            />
            <ResultRows
              className="mt-6"
              rows={[
                {
                  label: "Hire charge",
                  value: formatCurrency(result.hire),
                  hint: `${result.rentalDays} × ${formatCurrency(
                    Math.max(0, dailyRate),
                  )}`,
                },
                {
                  label: "Insurance",
                  value: formatCurrency(result.insurance),
                  hint: `${result.rentalDays} × ${formatCurrency(
                    Math.max(0, insurancePerDay),
                  )}`,
                },
                {
                  label: "Excess mileage",
                  value: formatCurrency(result.excessCharge),
                  hint: result.unlimited
                    ? "Unlimited mileage entered"
                    : `${formatNumber(result.excessMiles)} miles over allowance`,
                },
                {
                  label: "Fuel or charging",
                  value: formatCurrency(result.fuel),
                },
                ...(result.fees > 0
                  ? [
                      {
                        label: "Additional fees",
                        value: formatCurrency(result.fees),
                      },
                    ]
                  : []),
                {
                  label: "Total spend",
                  value: formatCurrency(result.total),
                  emphasis: true,
                },
              ]}
            />
            <ToolNote tone="dark">
              A deposit is usually authorised or held on your card and released after the car is
              returned, subject to the rental agreement. It is shown separately and is not part
              of the total spend above.
            </ToolNote>
          </ResultPanel>

          <div className="flex flex-wrap items-center justify-between gap-4 border border-line bg-white p-5">
            <div>
              <p className="eyebrow mb-1">Refundable deposit</p>
              <p className="text-xs leading-relaxed text-graphite">
                Held against the rental, not charged as part of the hire. Check the release terms
                and excess.
              </p>
            </div>
            <p className="font-sans text-2xl font-semibold tabular-nums text-ink">
              {formatCurrency(result.refundableDeposit)}
            </p>
          </div>

          <div className="border border-line bg-white">
            <div className="flex items-baseline justify-between gap-4 border-b border-line p-5">
              <div>
                <p className="eyebrow">Where it goes</p>
                <h2 className="mt-1 text-lg font-semibold">Cost breakdown</h2>
              </div>
              <p className="font-mono text-sm tabular-nums text-ink">
                {formatCurrency(result.total)}
              </p>
            </div>
            <div className="p-5">
              {result.categories.length ? (
                <>
                  <BreakdownBar
                    items={result.categories}
                    total={result.total}
                  />
                  <dl className="mt-5 divide-y divide-line">
                    {result.categories.map((category) => (
                      <div
                        key={category.label}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="text-sm text-graphite">
                          {category.label}
                        </dt>
                        <dd className="text-sm tabular-nums text-ink">
                          {formatCurrency(category.value)}
                        </dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-sm font-semibold text-ink">
                        Total spend
                      </dt>
                      <dd className="text-sm font-semibold tabular-nums text-ink">
                        {formatCurrency(result.total)}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="text-sm text-graphite">
                  Add a daily rate to see the cost breakdown.
                </p>
              )}
            </div>
          </div>

          <StatGrid
            items={[
              {
                label: "Effective daily cost",
                value: formatCurrency(result.perDay, { decimals: 2 }),
                note: "Including extras",
              },
              {
                label: "Cost per mile",
                value:
                  result.miles > 0
                    ? `${formatNumber(result.perMile * 100, 1)}p`
                    : "—",
                note: result.unlimited
                  ? "No mileage cap entered"
                  : `${formatNumber(result.miles)} miles planned`,
              },
              {
                label: "Within the allowance",
                value: formatCurrency(result.withinAllowanceTotal),
                note: result.unlimited
                  ? "Unlimited mileage"
                  : `${formatNumber(result.allowance)} miles included`,
              },
            ]}
          />

          <div className="border border-line bg-paper-deep/50 p-5">
            <p className="text-[0.6875rem] leading-relaxed text-graphite">
              Rental quotes often look cheaper than they are. Check the excess on the insurance,
              the fuel or charge return policy, the mileage allowance and any young-driver or
              additional-driver surcharge before comparing totals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
