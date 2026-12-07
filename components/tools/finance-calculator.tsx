"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  NumberField,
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
import { monthlyPayment } from "@/lib/calc";
import { ArrowRight } from "@/components/ui/icons";

type Product = "loan" | "hp" | "pcp";

const productLabels: Record<Product, string> = {
  loan: "Personal loan",
  hp: "Hire purchase (HP)",
  pcp: "PCP-style agreement",
};

const defaults = {
  price: 20000,
  deposit: 3000,
  apr: 8.9,
  term: 48,
  balloon: 4000,
  product: "hp" as Product,
};

const terms = [24, 36, 48, 60];

export function FinanceCalculator() {
  const [price, setPrice] = useState(defaults.price);
  const [deposit, setDeposit] = useState(defaults.deposit);
  const [apr, setApr] = useState(defaults.apr);
  const [term, setTerm] = useState(defaults.term);
  const [balloon, setBalloon] = useState(defaults.balloon);
  const [product, setProduct] = useState<Product>(defaults.product);

  const result = useMemo(() => {
    const vehiclePrice = Math.max(0, price);
    const safeDeposit = Math.max(0, deposit);
    const financed = Math.max(0, vehiclePrice - safeDeposit);
    const months = Math.max(1, Math.round(term));
    const rate = Math.max(0, apr);
    const monthlyRate = rate / 100 / 12;

    const rawBalloon = product === "pcp" ? Math.max(0, balloon) : 0;
    const effectiveBalloon = Math.min(rawBalloon, financed);
    const balloonCapped = rawBalloon > financed;

    // Discount the final payment back to today, then amortise the rest.
    // This keeps the monthly payment consistent with the APR and shows the
    // balloon as a separate amount due at the end.
    const presentValueOfBalloon =
      monthlyRate === 0
        ? effectiveBalloon
        : effectiveBalloon / Math.pow(1 + monthlyRate, months);

    const principalToAmortise = Math.max(0, financed - presentValueOfBalloon);
    const payment = monthlyPayment(principalToAmortise, rate, months);
    const totalPayments = payment * months + effectiveBalloon;
    const totalPayable = safeDeposit + totalPayments;
    const costOfCredit = Math.max(0, totalPayments - financed);

    const comparison = terms.map((comparisonTerm) => {
      const pv =
        monthlyRate === 0
          ? effectiveBalloon
          : effectiveBalloon / Math.pow(1 + monthlyRate, comparisonTerm);
      const comparisonPayment = monthlyPayment(
        Math.max(0, financed - pv),
        rate,
        comparisonTerm,
      );
      const comparisonTotal = comparisonPayment * comparisonTerm + effectiveBalloon;
      return {
        term: comparisonTerm,
        monthly: comparisonPayment,
        total: comparisonTotal,
        credit: Math.max(0, comparisonTotal - financed),
      };
    });

    return {
      vehiclePrice,
      safeDeposit,
      financed,
      months,
      rate,
      effectiveBalloon,
      balloonCapped,
      payment,
      totalPayments,
      totalPayable,
      costOfCredit,
      comparison,
      aprShare: totalPayable > 0 ? (costOfCredit / totalPayable) * 100 : 0,
    };
  }, [price, deposit, apr, term, balloon, product]);

  const reset = () => {
    setPrice(defaults.price);
    setDeposit(defaults.deposit);
    setApr(defaults.apr);
    setTerm(defaults.term);
    setBalloon(defaults.balloon);
    setProduct(defaults.product);
  };

  const handleProduct = (value: string) => {
    const next = value as Product;
    setProduct(next);
    if (next === "pcp" && balloon <= 0) {
      setBalloon(Math.round(Math.max(0, price - deposit) * 0.3));
    }
  };

  const noFinance = result.financed <= 0;
  const invalidTerm = term < 12 || term > 84;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
      <div className="border border-line bg-white p-5 sm:p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p className="eyebrow">The agreement</p>
          <ResetButton onClick={reset} />
        </div>

        <div className="space-y-6">
          <SelectField
            label="Finance product"
            value={product}
            onChange={handleProduct}
            options={[
              { value: "loan", label: productLabels.loan },
              { value: "hp", label: productLabels.hp },
              { value: "pcp", label: productLabels.pcp },
            ]}
            hint="HP and PCP are secured against the car; a personal loan is not."
          />
          <NumberField
            label="Vehicle price"
            value={price}
            onChange={setPrice}
            prefix="£"
            min={0}
            step={500}
            hint="The agreed price of the car, before any optional extras or fees."
          />
          <NumberField
            label="Deposit"
            value={deposit}
            onChange={setDeposit}
            prefix="£"
            min={0}
            step={100}
            hint="Cash or part-exchange equity going into the deal."
          />
          <div className="border-y border-line py-3">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-[0.8125rem] font-semibold text-ink">
                Amount financed
              </span>
              <span className="font-mono text-[1.0625rem] tabular-nums text-ink">
                {formatCurrency(result.financed)}
              </span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-graphite">
              Calculated as the vehicle price minus the deposit. This is the amount the interest
              is charged on.
            </p>
          </div>
          <NumberField
            label="Interest rate (APR)"
            value={apr}
            onChange={setApr}
            min={0}
            max={49.9}
            step={0.1}
            suffix="%"
            hint="The annual percentage rate. Use the rate you have actually been quoted, not the best rate advertised."
          />
          <NumberField
            label="Term"
            value={term}
            onChange={setTerm}
            min={12}
            max={84}
            step={12}
            suffix="months"
            hint="Most car agreements run for 24 to 60 months."
            error={invalidTerm ? "Use a term of 12 to 84 months." : undefined}
          />
          {product === "pcp" ? (
            <NumberField
              label="Optional final payment (balloon)"
              value={balloon}
              onChange={setBalloon}
              prefix="£"
              min={0}
              step={250}
              hint="The guaranteed future value or balloon. It is due at the end unless you return or refinance the car."
              error={
                result.balloonCapped && result.financed > 0
                  ? "The balloon cannot exceed the amount financed; it has been capped for this illustration."
                  : undefined
              }
            />
          ) : null}
        </div>

        <p className="mt-7 border-t border-line pt-4 text-xs leading-relaxed text-graphite">
          Figures are illustrative and stored nowhere. A lender&apos;s quote may include
          arrangement, documentation, optional insurance or delivery fees that are not modelled
          here.
        </p>
      </div>

      <div className="space-y-5">
        <ResultPanel>
          <ResultHero
            label="Estimated monthly repayment"
            value={noFinance ? "£0" : formatCurrency(result.payment)}
            suffix={noFinance ? "no finance needed" : "per month"}
            note={
              noFinance
                ? "The deposit covers the full vehicle price, so there is nothing to finance."
                : `${productLabels[product]} · ${result.months} months at ${formatNumber(
                    result.rate,
                    1,
                  )}% APR${result.effectiveBalloon > 0 ? ` · ${formatCurrency(result.effectiveBalloon)} final payment` : ""}.`
            }
          />
          <ResultRows
            className="mt-6"
            rows={[
              { label: "Vehicle price", value: formatCurrency(result.vehiclePrice) },
              { label: "Deposit", value: `− ${formatCurrency(result.safeDeposit)}` },
              {
                label: "Amount financed",
                value: formatCurrency(result.financed),
                emphasis: true,
              },
              {
                label: "Total of monthly payments",
                value: formatCurrency(result.payment * result.months),
              },
              ...(result.effectiveBalloon > 0
                ? [
                    {
                      label: "Final balloon payment",
                      value: formatCurrency(result.effectiveBalloon),
                      hint: "Due at the end, or refinanced or settled by returning the car",
                    },
                  ]
                : []),
              {
                label: "Total amount payable",
                value: formatCurrency(result.totalPayable),
                emphasis: true,
                hint: "Deposit plus every payment, including the balloon",
              },
              {
                label: "Cost of credit",
                value: formatCurrency(result.costOfCredit),
                hint: "Interest and charges over the term",
              },
            ]}
          />
          <ToolNote tone="dark">
            This is not a finance quotation or a credit offer. A representative APR is not
            guaranteed: your rate depends on the lender, your credit file, the term, the deposit
            and the car. PCP agreements also carry mileage and condition limits.
          </ToolNote>
        </ResultPanel>

        <div className="border border-line bg-white p-5 sm:p-6">
          <p className="eyebrow mb-3">What you are agreeing to</p>
          {product === "loan" ? (
            <p className="text-sm leading-relaxed text-graphite">
              A personal loan is unsecured: the car is not at risk if you miss a payment, but the
              debt remains. You own the car from day one, can sell it whenever you like, and the
              loan term is independent of the car&apos;s value. Rates are usually fixed.
            </p>
          ) : product === "hp" ? (
            <p className="text-sm leading-relaxed text-graphite">
              With hire purchase you own the car at the end once the final payment is made. The
              agreement is secured against the vehicle, so it can be repossessed if you stop
              paying. You can settle early, often with a rebate, but early-settlement figures
              must come from the lender.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-graphite">
              A PCP splits the cost into monthly payments and an optional final payment (the
              balloon). At the end you can pay the balloon and keep the car, refinance it, or
              return it subject to mileage and condition limits. The balloon is not a deposit and
              is not automatically paid off.
            </p>
          )}
          <div className="mt-4 border-t border-line pt-3">
            <Link href="/guides/understanding-pcp-and-hp-car-finance" className="link-arrow">
              Read the PCP and HP guide <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="border border-line bg-white">
          <div className="border-b border-line p-5">
            <p className="eyebrow">Term comparison</p>
            <p className="mt-1 text-sm leading-relaxed text-graphite">
              The same amount financed and APR over different terms. Where a balloon is entered,
              the same final payment is assumed for each term, which a lender would not
              necessarily do.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="table-spec min-w-[440px]">
              <caption className="sr-only">
                Monthly repayment, total payable and cost of credit at different terms
              </caption>
              <thead>
                <tr>
                  <th scope="col">Term</th>
                  <th scope="col">Monthly</th>
                  <th scope="col">Total payable</th>
                  <th scope="col">Cost of credit</th>
                </tr>
              </thead>
              <tbody>
                {result.comparison.map((row) => (
                  <tr
                    key={row.term}
                    className={row.term === result.months ? "bg-paper-deep/40" : ""}
                  >
                    <td>
                      <span className="font-medium text-ink">{row.term} months</span>
                      {row.term === result.months ? (
                        <span className="mt-0.5 block font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-accent">
                          Selected
                        </span>
                      ) : null}
                    </td>
                    <td className="font-medium text-ink">{formatCurrency(row.monthly)}</td>
                    <td>{formatCurrency(row.total + result.safeDeposit)}</td>
                    <td>{formatCurrency(row.credit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="border-t border-line p-4 text-[0.6875rem] leading-relaxed text-graphite">
            A longer term lowers the monthly payment but usually increases the total cost of
            credit. It also keeps you in negative equity for longer if the car loses value
            quickly.
          </p>
        </div>

        <StatGrid
          items={[
            {
              label: "Cost of credit",
              value: formatCurrency(result.costOfCredit),
              note: `${formatNumber(result.aprShare, 1)}% of total payable`,
            },
            {
              label: "Total payable",
              value: formatCurrency(result.totalPayable),
              note: "including the deposit",
            },
            {
              label: "Final payment",
              value:
                result.effectiveBalloon > 0
                  ? formatCurrency(result.effectiveBalloon)
                  : "None",
              note: product === "pcp" ? "balloon at end of term" : "HP ends with £0 balloon",
            },
          ]}
        />
      </div>
    </div>
  );
}
