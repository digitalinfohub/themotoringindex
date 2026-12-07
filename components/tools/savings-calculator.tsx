"use client";

import { useMemo, useState } from "react";
import {
  NumberField,
  RangeField,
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
import { monthsLabel } from "@/lib/calc";

const defaults = {
  targetPrice: 14000,
  currentSavings: 2500,
  deposit: 3500,
  monthly: 250,
  interest: 2.5,
};

const terms = [12, 24, 36, 48];

/**
 * Months to reach a savings target with monthly contributions made at the end
 * of each month and interest compounded monthly. Returns null if the target is
 * not reachable with the contribution entered.
 *
 * Solves: target = current(1+r)^n + contribution * ((1+r)^n - 1) / r
 */
function monthsToTarget(
  target: number,
  current: number,
  monthly: number,
  annualRatePercent: number,
): number | null {
  if (target <= current) return 0;
  if (monthly <= 0) return null;

  const rate = Math.max(0, annualRatePercent) / 100 / 12;
  if (rate === 0) return Math.ceil((target - current) / monthly);

  const numerator = target * rate + monthly;
  const denominator = current * rate + monthly;
  if (denominator <= 0) return null;

  const months = Math.log(numerator / denominator) / Math.log(1 + rate);
  if (!Number.isFinite(months) || months <= 0) return null;
  return Math.ceil(months);
}

export function SavingsCalculator() {
  const [targetPrice, setTargetPrice] = useState(defaults.targetPrice);
  const [currentSavings, setCurrentSavings] = useState(defaults.currentSavings);
  const [deposit, setDeposit] = useState(defaults.deposit);
  const [monthly, setMonthly] = useState(defaults.monthly);
  const [interest, setInterest] = useState(defaults.interest);

  const result = useMemo(() => {
    const price = Math.max(0, targetPrice);
    const saved = Math.max(0, currentSavings);
    const contribution = Math.max(0, monthly);
    const rate = Math.max(0, interest);

    // The saving goal is the deposit, capped at the price of the car.
    const rawGoal = Math.max(0, deposit);
    const goal = price > 0 ? Math.min(rawGoal, price) : rawGoal;

    const remaining = Math.max(0, goal - saved);
    const progress = goal > 0 ? Math.min(100, (saved / goal) * 100) : 100;
    const carProgress = price > 0 ? Math.min(100, (saved / price) * 100) : 0;
    const months = monthsToTarget(goal, saved, contribution, rate);

    const timeline = terms.map((term) => {
      const monthlyRate = rate / 100 / 12;
      const grownSavings = saved * Math.pow(1 + monthlyRate, term);
      const gap = Math.max(0, goal - grownSavings);
      const annuityFactor =
        monthlyRate === 0
          ? term
          : (Math.pow(1 + monthlyRate, term) - 1) / monthlyRate;
      const required = annuityFactor > 0 ? gap / annuityFactor : 0;
      const contributions = required * term;
      const interestEarned = Math.max(0, goal - saved - contributions);
      return {
        term,
        required: Math.ceil(required),
        contributions,
        interestEarned,
        alreadyThere: gap === 0,
      };
    });

    const interestAtContribution =
      months === null
        ? null
        : Math.max(0, goal - saved - contribution * months);

    return {
      price,
      saved,
      contribution,
      goal,
      remaining,
      progress,
      carProgress,
      months,
      timeline,
      interestAtContribution,
      monthlyRequiredForYear:
        timeline.find((item) => item.term === 12)?.required ?? 0,
    };
  }, [targetPrice, currentSavings, deposit, monthly, interest]);

  const reset = () => {
    setTargetPrice(defaults.targetPrice);
    setCurrentSavings(defaults.currentSavings);
    setDeposit(defaults.deposit);
    setMonthly(defaults.monthly);
    setInterest(defaults.interest);
  };

  const blocked = result.months === null && result.remaining > 0;
  const reached = result.remaining === 0 && result.goal > 0;
  const goalUnset = result.goal <= 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <div className="border border-line bg-white p-5 sm:p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="eyebrow">Your savings plan</p>
          <ResetButton onClick={reset} />
        </div>

        <div className="space-y-6">
          <NumberField
            label="Target vehicle price"
            value={targetPrice}
            onChange={setTargetPrice}
            prefix="£"
            min={0}
            step={500}
            hint="The price of the car you are working towards, not the amount you need to borrow."
          />
          <NumberField
            label="Current savings"
            value={currentSavings}
            onChange={setCurrentSavings}
            prefix="£"
            min={0}
            step={100}
            hint="Money already set aside for the car. Keep a separate emergency fund out of this figure."
          />
          <NumberField
            label="Desired deposit"
            value={deposit}
            onChange={setDeposit}
            prefix="£"
            min={0}
            step={100}
            hint="The amount you want to put down. If this is close to the car price, you are saving for a cash purchase."
          />
          <RangeField
            label="Monthly contribution"
            value={monthly}
            onChange={setMonthly}
            min={0}
            max={1500}
            step={25}
            format={(value) => `${formatCurrency(value)}/mo`}
            hint="An amount you can sustain every month, not an optimistic best month."
          />
          <NumberField
            label="Interest rate on savings"
            value={interest}
            onChange={setInterest}
            min={0}
            max={15}
            step={0.1}
            suffix="%"
            hint="Optional. Enter the AER you actually earn; use 0% for a non-interest-bearing account."
          />
        </div>

        <div className="mt-7 border-t border-line pt-4">
          <p className="text-xs leading-relaxed text-graphite">
            Values are illustrative and stay in your browser. This calculator does not
            recommend a savings account or a car.
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <ResultPanel>
          <ResultHero
            label="Estimated time to your deposit"
            value={
              goalUnset
                ? "—"
                : reached
                  ? "Already there"
                  : result.months === null
                    ? "Not on track"
                    : monthsLabel(result.months)
            }
            suffix={reached || goalUnset ? undefined : "at your current pace"}
            note={
              goalUnset
                ? "Set a deposit target and a monthly contribution to see a timeline."
                : reached
                  ? `You have already saved ${formatCurrency(result.saved)} towards a ${formatCurrency(result.goal)} deposit. The rest of the car price may still need funding.`
                  : result.months === null
                    ? "At £0 a month, the target will not be reached. Add a monthly contribution or reduce the deposit target."
                    : `Saving ${formatCurrency(result.contribution)} a month takes you to ${formatCurrency(result.goal)} in ${monthsLabel(result.months)}.`
            }
          />
          <ResultRows
            className="mt-6"
            rows={[
              { label: "Car price", value: formatCurrency(result.price) },
              { label: "Deposit target", value: formatCurrency(result.goal) },
              { label: "Saved so far", value: `− ${formatCurrency(result.saved)}` },
              {
                label: "Still to save",
                value: formatCurrency(result.remaining),
                emphasis: true,
              },
              {
                label: "Monthly contribution",
                value: `${formatCurrency(result.contribution)}/mo`,
              },
              {
                label: "Interest earned on the way",
                value:
                  result.interestAtContribution === null
                    ? "—"
                    : formatCurrency(result.interestAtContribution),
                hint:
                  result.interestAtContribution === null
                    ? undefined
                    : "Illustrative, at your entered rate",
              },
            ]}
          />
          <ToolNote tone="dark">
            Savings rates and tax rules change. Interest is modelled at a constant rate and
            assumes contributions are paid at the end of each month. This is an estimate, not
            financial advice or a savings product illustration.
          </ToolNote>
        </ResultPanel>

        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <p className="eyebrow">Progress</p>
            <p className="font-mono text-xs tabular-nums text-graphite">
              {formatCurrency(result.saved)} / {formatCurrency(result.goal)}
            </p>
          </div>
          <ProgressIndicator
            value={result.progress}
            label="Deposit target covered"
            sublabel={
              result.goal > 0
                ? `${formatNumber(result.progress, 0)}% of the deposit target is already saved.`
                : "Set a deposit target above £0 to see progress."
            }
          />
          <div className="mt-5 border-t border-line pt-4">
            <div className="flex items-baseline justify-between gap-4 text-xs">
              <span className="text-graphite">Full car price covered</span>
              <span className="font-mono tabular-nums text-ink">
                {formatNumber(result.carProgress, 0)}%
              </span>
            </div>
            <div className="mt-2 h-1 w-full bg-ink/10" aria-hidden="true">
              <div
                className="h-full bg-ink/40"
                style={{ width: `${result.carProgress}%` }}
              />
            </div>
          </div>
          {blocked ? (
            <p className="mt-4 border-l-2 border-accent pl-3 text-xs leading-relaxed text-accent-deep" role="status">
              With no monthly contribution, your current savings alone will not bridge the gap.
              Increase the monthly amount or lower the deposit target.
            </p>
          ) : null}
        </div>

        <div className="border border-line bg-white">
          <div className="border-b border-line p-5">
            <p className="eyebrow">Alternative timelines</p>
            <p className="mt-1 text-sm leading-relaxed text-graphite">
              The monthly amount needed to reach the same deposit target sooner. Amounts are
              rounded up to the nearest pound.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="table-spec min-w-[420px]">
              <caption className="sr-only">
                Monthly contribution required to reach the deposit target in different
                timeframes
              </caption>
              <thead>
                <tr>
                  <th scope="col">Timeline</th>
                  <th scope="col">Monthly needed</th>
                  <th scope="col">Your contributions</th>
                  <th scope="col">Interest</th>
                </tr>
              </thead>
              <tbody>
                {result.timeline.map((row) => (
                  <tr key={row.term}>
                    <td>
                      <span className="font-medium text-ink">{row.term} months</span>
                      <span className="mt-0.5 block text-[0.6875rem] text-graphite">
                        {monthsLabel(row.term)}
                      </span>
                    </td>
                    <td className="font-medium text-ink">
                      {formatCurrency(row.required)}
                    </td>
                    <td>
                      {row.alreadyThere
                        ? "—"
                        : formatCurrency(Math.ceil(row.contributions))}
                    </td>
                    <td>{row.alreadyThere ? "—" : formatCurrency(row.interestEarned)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-line p-4 text-[0.6875rem] leading-relaxed text-graphite">
            Interest is calculated on the reducing balance and compounded monthly. A shorter
            timeline needs larger contributions; a longer one needs smaller ones but leaves more
            time for the car market to change.
          </p>
        </div>

        <StatGrid
          items={[
            {
              label: "Remaining",
              value: formatCurrency(result.remaining),
              note: "to reach the deposit",
            },
            {
              label: "12-month plan",
              value: formatCurrency(result.monthlyRequiredForYear),
              note: "a month to hit target in a year",
            },
            {
              label: "Current pace",
              value:
                result.months === null ? "—" : monthsLabel(result.months),
              note: "at your contribution",
            },
          ]}
        />
      </div>
    </div>
  );
}
