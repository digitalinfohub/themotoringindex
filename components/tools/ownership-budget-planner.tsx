"use client";

import { useMemo, useState } from "react";
import { NumberField, ResetButton } from "@/components/tools/fields";
import {
  BreakdownBar,
  ProgressIndicator,
  ResultHero,
  ResultPanel,
  ResultRows,
  ToolNote,
} from "@/components/tools/results";
import { formatCurrency, formatNumber } from "@/lib/format";
import { ukReference } from "@/lib/site";

type CostField = {
  id: string;
  label: string;
  hint?: string;
  value: number;
};

const costFields: CostField[] = [
  {
    id: "finance",
    label: "Finance payments",
    hint: "Annual total, for example 12 × your monthly payment. Leave at 0 if none.",
    value: 0,
  },
  {
    id: "insurance",
    label: "Insurance",
    hint: "Your annual premium.",
    value: 650,
  },
  {
    id: "energy",
    label: "Fuel or electricity",
    hint: "Your annual energy spend.",
    value: 1200,
  },
  {
    id: "tax",
    label: "Vehicle tax",
    hint: "The 2026/27 standard rate is £200 for many cars; a supplement may apply.",
    value: ukReference.vedStandard,
  },
  {
    id: "servicing",
    label: "Servicing",
    hint: "Routine servicing and consumables.",
    value: 350,
  },
  {
    id: "mot",
    label: "MOT",
    hint: `DVSA maximum fee for a car is £${ukReference.motMaxFee.toFixed(2)}.`,
    value: ukReference.motMaxFee,
  },
  {
    id: "tyres",
    label: "Tyres",
    value: 200,
    hint: "An annual allowance for wear and replacement.",
  },
  {
    id: "parking",
    label: "Parking & permits",
    value: 120,
    hint: "Residents' permits, season tickets or daily parking.",
  },
  {
    id: "breakdown",
    label: "Breakdown cover",
    value: 60,
    hint: "Annual policy or pay-per-call budget.",
  },
  {
    id: "repairs",
    label: "Repairs & contingency",
    value: 300,
    hint: "A buffer for faults rather than a prediction.",
  },
  {
    id: "other",
    label: "Other",
    value: 100,
    hint: "Cleaning, accessories or anything else.",
  },
];

const colours: Record<string, string> = {
  finance: "#121316",
  insurance: "#1F4D3A",
  energy: "#C2462B",
  tax: "#565A61",
  servicing: "#E87255",
  mot: "#C9A227",
  tyres: "#8A8E95",
  parking: "#2F5D5B",
  breakdown: "#6B4E3D",
  repairs: "#A78B71",
  other: "#C9C3B6",
};

const initialCosts: Record<string, number> = Object.fromEntries(
  costFields.map((field) => [field.id, field.value]),
);

export function OwnershipBudgetPlanner() {
  const [costs, setCosts] = useState<Record<string, number>>(initialCosts);
  const [income, setIncome] = useState(0);

  const setCost = (id: string, value: number) => {
    setCosts((previous) => ({ ...previous, [id]: value }));
  };

  const result = useMemo(() => {
    const categories = costFields
      .map((field) => ({
        id: field.id,
        label: field.label,
        value: Math.max(0, costs[field.id] ?? 0),
        color: colours[field.id] ?? "#8A8E95",
      }))
      .filter((category) => category.value > 0);

    const annualTotal = categories.reduce(
      (sum, category) => sum + category.value,
      0,
    );
    const monthlyTotal = annualTotal / 12;
    const weeklyTotal = annualTotal / 52;
    const largest =
      categories.length > 0
        ? categories.reduce((biggest, category) =>
            category.value > biggest.value ? category : biggest,
          )
        : null;
    const netMonthlyIncome = Math.max(0, income);
    const incomeShare =
      netMonthlyIncome > 0 ? (monthlyTotal / netMonthlyIncome) * 100 : null;

    return {
      categories,
      annualTotal,
      monthlyTotal,
      weeklyTotal,
      largest,
      netMonthlyIncome,
      incomeShare,
    };
  }, [costs, income]);

  const reset = () => {
    setCosts(initialCosts);
    setIncome(0);
  };

  return (
    <div>
      <p className="sr-only" role="status" aria-live="polite">
        {`Estimated annual ownership cost ${formatCurrency(
          result.annualTotal,
        )}, or ${formatCurrency(result.monthlyTotal)} a month.`}
      </p>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Your annual costs</p>
            <ResetButton onClick={reset} />
          </div>

          <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
            {costFields.map((field) => (
              <NumberField
                key={field.id}
                label={field.label}
                value={costs[field.id] ?? 0}
                onChange={(value) => setCost(field.id, value)}
                prefix="£"
                min={0}
                step={field.id === "mot" ? 1 : 25}
                hint={field.hint}
              />
            ))}
          </div>

          <div className="mt-7 border-t border-line pt-6">
            <NumberField
              label="Net monthly income (optional)"
              value={income}
              onChange={setIncome}
              prefix="£"
              min={0}
              step={50}
              hint="Used only to show what share of income motoring consumes. Leave at 0 to skip."
            />
          </div>

          <p className="mt-6 border-t border-line pt-3 text-[0.625rem] leading-relaxed text-graphite">
            Default figures are editable placeholders based on common UK ownership costs and
            dated public rates. They are not averages, quotes or predictions. Use your own bills
            where you have them.
          </p>
        </div>

        <div className="space-y-5">
          <ResultPanel>
            <ResultHero
              label="Total annual cost of ownership"
              value={formatCurrency(result.annualTotal)}
              suffix="per year"
              note="Cash costs only. Depreciation is excluded unless you add it yourself."
            />
            <ResultRows
              className="mt-6"
              rows={[
                {
                  label: "Monthly set-aside",
                  value: formatCurrency(result.monthlyTotal),
                  emphasis: true,
                },
                {
                  label: "Weekly equivalent",
                  value: formatCurrency(result.weeklyTotal),
                },
                ...(result.incomeShare !== null
                  ? [
                      {
                        label: "Share of net income",
                        value: `${formatNumber(
                          result.incomeShare,
                          0,
                        )}%`,
                        hint: `${formatCurrency(
                          result.monthlyTotal,
                        )} of ${formatCurrency(result.netMonthlyIncome)} a month`,
                      },
                    ]
                  : []),
                ...(result.largest
                  ? [
                      {
                        label: "Largest cost",
                        value: `${result.largest.label}`,
                        hint: formatCurrency(result.largest.value) + " a year",
                      },
                    ]
                  : []),
              ]}
            />
            <ToolNote tone="dark">
              Depreciation is usually the biggest cost of newer cars, but it is not a bill you
              pay each month. To include it, add an estimated annual loss of value under Other.
            </ToolNote>
          </ResultPanel>

          <div className="border border-line bg-white">
            <div className="flex items-baseline justify-between gap-4 border-b border-line p-5">
              <div>
                <p className="eyebrow">Annual allocation</p>
                <h2 className="mt-1 text-lg font-semibold">Where the money goes</h2>
              </div>
              <p className="font-mono text-sm tabular-nums text-ink">
                {formatCurrency(result.annualTotal)}
              </p>
            </div>
            <div className="p-5">
              {result.categories.length ? (
                <>
                  <BreakdownBar
                    items={result.categories.map((category) => ({
                      label: category.label,
                      value: category.value,
                      color: category.color,
                    }))}
                    total={result.annualTotal}
                  />
                  <dl className="mt-5 divide-y divide-line">
                    {result.categories.map((category) => (
                      <div
                        key={category.id}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="text-sm text-graphite">
                          {category.label}
                        </dt>
                        <dd className="text-sm tabular-nums text-ink">
                          {formatCurrency(category.value)}
                          <span className="ml-3 inline-block w-10 text-right text-[0.6875rem] text-graphite">
                            {result.annualTotal > 0
                              ? `${formatNumber(
                                  (category.value / result.annualTotal) * 100,
                                  0,
                                )}%`
                              : "0%"}
                          </span>
                        </dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-sm font-semibold text-ink">
                        Total annual cost
                      </dt>
                      <dd className="text-sm font-semibold tabular-nums text-ink">
                        {formatCurrency(result.annualTotal)}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="text-sm text-graphite">
                  Enter your annual costs to see how they add up.
                </p>
              )}
            </div>
          </div>

          <div className="border border-line bg-white p-5">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <p className="eyebrow">Affordability check</p>
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite">
                Optional
              </p>
            </div>
            {result.incomeShare !== null ? (
              <>
                <ProgressIndicator
                  value={result.incomeShare}
                  label="Motoring as a share of net income"
                  sublabel={`${formatCurrency(
                    result.monthlyTotal,
                  )} a month against ${formatCurrency(
                    result.netMonthlyIncome,
                  )} net income.`}
                />
                <p className="mt-3 text-xs leading-relaxed text-graphite">
                  {result.incomeShare > 100
                    ? "The costs entered exceed the income entered. Check the figures and whether a cheaper car, a lower-finance option or a different insurance quote would help."
                    : "This share is a budgeting observation, not a lending rule. Housing, food, energy and other commitments also have to fit within the same income."}
                </p>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-graphite">
                Add your net monthly income on the left to see what share of it motoring takes.
                The figure is not stored or sent anywhere.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
