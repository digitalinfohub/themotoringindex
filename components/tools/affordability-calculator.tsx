"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  NumberField,
  RangeField,
  SelectField,
  ResetButton,
} from "@/components/tools/fields";
import {
  ProgressIndicator,
  ResultHero,
  ResultPanel,
  ResultRows,
  StatGrid,
  ToolNote,
} from "@/components/tools/results";
import { formatCurrency, formatNumber } from "@/lib/format";
import { monthlyPayment, roundPounds } from "@/lib/calc";
import { ArrowRight } from "@/components/ui/icons";

const defaults = {
  income: 3200,
  essentials: 1450,
  commitments: 320,
  savings: 4000,
  targetPrice: 18000,
  term: 60,
  apr: 8.9,
  bufferPercent: 10,
};

export function AffordabilityCalculator() {
  const [income, setIncome] = useState(defaults.income);
  const [essentials, setEssentials] = useState(defaults.essentials);
  const [commitments, setCommitments] = useState(defaults.commitments);
  const [savings, setSavings] = useState(defaults.savings);
  const [targetPrice, setTargetPrice] = useState(defaults.targetPrice);
  const [term, setTerm] = useState(defaults.term);
  const [apr, setApr] = useState(defaults.apr);
  const [bufferPercent, setBufferPercent] = useState(defaults.bufferPercent);
  const [runningBasis, setRunningBasis] = useState("own");

  const result = useMemo(() => {
    const incomeValue = Math.max(0, income);
    const buffer = incomeValue * (bufferPercent / 100);
    const discretionary = Math.max(
      0,
      incomeValue - Math.max(0, essentials) - Math.max(0, commitments) - buffer,
    );

    // Leave half of discretionary income for everything else in life.
    const vehicleBudget = Math.floor(discretionary * 0.5);

    // Keep a £1,000 emergency reserve out of the available savings.
    const usableSavings = Math.max(0, savings - 1000);
    const deposit = Math.min(usableSavings, Math.max(0, targetPrice * 0.4));
    const loan = Math.max(0, targetPrice - deposit);
    const repayment = monthlyPayment(loan, apr, Math.max(12, term));

    const runningEstimate =
      runningBasis === "own"
        ? Math.round(targetPrice * 0.011 + 55)
        : runningBasis === "family"
          ? Math.round(targetPrice * 0.013 + 75)
          : Math.round(targetPrice * 0.009 + 40);

    const totalMonthly = repayment + runningEstimate;
    const fits = totalMonthly <= vehicleBudget;
    const gap = Math.max(0, totalMonthly - vehicleBudget);
    const maxFinanceBudget = Math.max(0, vehicleBudget - runningEstimate);

    return {
      buffer,
      discretionary,
      vehicleBudget,
      usableSavings,
      deposit,
      loan,
      repayment,
      runningEstimate,
      totalMonthly,
      fits,
      gap,
      maxFinanceBudget,
      depositShare: targetPrice > 0 ? (deposit / targetPrice) * 100 : 0,
    };
  }, [income, essentials, commitments, savings, targetPrice, term, apr, bufferPercent, runningBasis]);

  const reset = () => {
    setIncome(defaults.income);
    setEssentials(defaults.essentials);
    setCommitments(defaults.commitments);
    setSavings(defaults.savings);
    setTargetPrice(defaults.targetPrice);
    setTerm(defaults.term);
    setApr(defaults.apr);
    setBufferPercent(defaults.bufferPercent);
    setRunningBasis("own");
  };

  const invalid = result.discretionary <= 0;

  return (
    <div>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Your monthly picture</p>
            <ResetButton onClick={reset} />
          </div>

          <div className="space-y-6">
            <NumberField
              label="Net monthly income"
              value={income}
              onChange={setIncome}
              prefix="£"
              min={0}
              step={50}
              hint="Take-home pay after tax and pension contributions."
            />
            <NumberField
              label="Essential monthly expenses"
              value={essentials}
              onChange={setEssentials}
              prefix="£"
              min={0}
              step={25}
              hint="Rent or mortgage, energy, food, council tax, childcare, phones."
            />
            <NumberField
              label="Existing financial commitments"
              value={commitments}
              onChange={setCommitments}
              prefix="£"
              min={0}
              step={25}
              hint="Loan repayments, credit cards, subscriptions and other fixed outgoings."
            />
            <NumberField
              label="Available savings"
              value={savings}
              onChange={setSavings}
              prefix="£"
              min={0}
              step={100}
              hint="Money you could put towards a deposit without touching your emergency fund."
            />
            <NumberField
              label="Desired vehicle price"
              value={targetPrice}
              onChange={setTargetPrice}
              prefix="£"
              min={0}
              step={500}
            />
            <SelectField
              label="Running-cost basis"
              value={runningBasis}
              onChange={setRunningBasis}
              options={[
                { value: "small", label: "Small car / low mileage" },
                { value: "own", label: "Typical car / mixed use" },
                { value: "family", label: "Family SUV / higher mileage" },
              ]}
              hint="A rough allowance for fuel, insurance, tax, servicing, MOT and tyres."
            />
            <RangeField
              label="Safety buffer"
              value={bufferPercent}
              onChange={setBufferPercent}
              min={5}
              max={25}
              step={1}
              format={(value) => `${value}% of income`}
              hint="Money deliberately left unallocated each month."
            />
            <div className="grid grid-cols-2 gap-4">
              <NumberField
                label="Finance term"
                value={term}
                onChange={setTerm}
                min={12}
                max={84}
                step={12}
                suffix="months"
              />
              <NumberField
                label="Illustrative APR"
                value={apr}
                onChange={setApr}
                min={0}
                max={29.9}
                step={0.1}
                suffix="%"
                hint="Not a quote."
              />
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <ResultPanel>
            <ResultHero
              label="Indicative vehicle budget"
              value={invalid ? "—" : formatCurrency(result.vehicleBudget)}
              suffix={invalid ? undefined : "per month"}
              note={
                invalid
                  ? "Your income does not currently cover essential spending and the chosen buffer."
                  : `This is ${formatCurrency(result.vehicleBudget)} for finance and running costs combined, after essentials, commitments and a ${bufferPercent}% buffer.`
              }
            />
            <ResultRows
              className="mt-6"
              rows={[
                { label: "Take-home income", value: formatCurrency(income) },
                { label: "Essentials + commitments", value: `− ${formatCurrency(essentials + commitments)}` },
                { label: `Safety buffer (${bufferPercent}%)`, value: `− ${formatCurrency(result.buffer)}` },
                { label: "Left for motoring and other spending", value: formatCurrency(result.discretionary) },
                { label: "Suggested motoring share (50%)", value: formatCurrency(result.vehicleBudget), emphasis: true },
              ]}
            />
            <ToolNote tone="dark">
              This is a budgeting estimate, not a lending decision. Lenders assess credit
              history, affordability and their own criteria. Do not treat the result as an
              approval or a target you must reach.
            </ToolNote>
          </ResultPanel>

          <div className="border border-line bg-white">
            <div className="border-b border-line p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="eyebrow">Your target car</p>
                  <p className="mt-1 text-lg font-semibold tabular-nums">
                    {formatCurrency(targetPrice)}
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.1em] ${
                    result.fits
                      ? "bg-[#1F4D3A]/10 text-[#1F4D3A]"
                      : "bg-accent/10 text-accent-deep"
                  }`}
                >
                  {invalid ? "No surplus" : result.fits ? "Within budget" : "Over budget"}
                </span>
              </div>
              <div className="mt-4">
                <ProgressIndicator
                  value={
                    result.vehicleBudget > 0
                      ? (result.totalMonthly / result.vehicleBudget) * 100
                      : 100
                  }
                  label="Estimated monthly cost vs budget"
                  sublabel={`${formatCurrency(result.totalMonthly)} estimated, against a ${formatCurrency(result.vehicleBudget)} budget`}
                />
              </div>
            </div>
            <div className="p-5">
              <ResultRows
                rows={[
                  {
                    label: "Deposit from savings",
                    value: formatCurrency(result.deposit),
                    hint: `${formatNumber(result.depositShare, 0)}% of the target price, keeping £1,000 back`,
                  },
                  { label: "Amount financed", value: formatCurrency(result.loan) },
                  {
                    label: "Estimated repayment",
                    value: `${formatCurrency(result.repayment)}/mo`,
                    hint: `${term} months at ${apr}% APR, illustrative`,
                  },
                  {
                    label: "Estimated running costs",
                    value: `${formatCurrency(result.runningEstimate)}/mo`,
                    hint: "Fuel, tax, insurance, servicing, MOT, tyres",
                  },
                  {
                    label: "Total estimated monthly cost",
                    value: formatCurrency(result.totalMonthly),
                    emphasis: true,
                  },
                ]}
              />
              {result.fits ? (
                <p className="mt-4 text-sm leading-relaxed text-graphite">
                  The target fits your suggested budget with roughly{" "}
                  <strong className="text-ink">{formatCurrency(result.vehicleBudget - result.totalMonthly)}</strong>{" "}
                  a month to spare. Keep that margin: insurance, tyres and repairs rarely arrive
                  on schedule.
                </p>
              ) : (
                <div className="mt-4 border-t border-line pt-4">
                  <p className="text-sm leading-relaxed text-graphite">
                    At this price the estimated cost is{" "}
                    <strong className="text-ink">{formatCurrency(result.gap)}</strong> a month
                    above the suggested budget. Options: increase the deposit to{" "}
                    {formatCurrency(Math.min(savings, targetPrice))}, choose a cheaper car, or
                    look for a lower APR. A car costing around{" "}
                    <strong className="text-ink">
                      {formatCurrency(result.maxFinanceBudget * Math.max(1, term) + result.deposit)}
                    </strong>{" "}
                    would keep the estimated finance payment within budget.
                  </p>
                  <Link href="/tools/finance-calculator" className="link-arrow mt-3">
                    Model the finance in detail <ArrowRight />
                  </Link>
                </div>
              )}
            </div>
          </div>

          <StatGrid
            items={[
              { label: "Budget", value: formatCurrency(result.vehicleBudget), note: "per month" },
              { label: "Max finance payment", value: formatCurrency(result.maxFinanceBudget), note: "after running costs" },
              { label: "Savings kept back", value: formatCurrency(Math.max(0, savings - result.deposit)), note: "including the £1,000 reserve" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
