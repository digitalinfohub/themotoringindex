import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { AffordabilityCalculator } from "@/components/tools/affordability-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car affordability calculator",
  description:
    "Work out an indicative monthly car budget from your take-home income, essential spending, commitments and savings. Free, no sign-up.",
  path: "/tools/affordability-calculator",
});

export default function AffordabilityCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car affordability calculator",
          description:
            "An illustrative monthly car budget calculator using income, essentials, commitments and savings.",
          path: "/tools/affordability-calculator",
        })}
      />
      <ToolPage
        slug="affordability-calculator"
        title="Car affordability calculator"
        description="Start with what your household can comfortably spare, not with the car you have already chosen. This calculator builds an indicative monthly motoring budget and tests a target vehicle against it."
        related={["finance-calculator", "savings-calculator", "running-cost-calculator"]}
        howItWorks={
          <>
            <p>
              The calculator adds up your take-home income, subtracts essential spending and
              existing commitments, then sets aside a safety buffer. Half of what remains is
              treated as an indicative motoring budget — the other half is left for everything
              else in life.
            </p>
            <p>
              It then takes the target price, uses your savings (keeping a £1,000 emergency
              reserve) as a deposit, and estimates the finance payment using the standard
              repayment formula for the term and APR you enter. A running-cost allowance based on
              the type of car is added to produce a total monthly estimate.
            </p>
            <p>
              The result is a budgeting tool, not an affordability assessment. A lender will
              check your credit file and may reach a different view.
            </p>
          </>
        }
        assumptions={[
          "Income should be net (take-home) and include only money you can rely on each month.",
          "The safety buffer defaults to 10% of income and is editable; it is money you deliberately leave unallocated.",
          "The motoring budget is half of discretionary income. That is a rule of thumb, not a lending rule.",
          "The deposit figure keeps £1,000 of savings as an emergency reserve and is capped at 40% of the car price.",
          "Finance is estimated with a standard repayment formula. Real agreements include fees, optional extras and lender-specific criteria.",
          "Running costs are an allowance, not a quote. Insurance, tyres and repairs vary enormously by vehicle and driver.",
        ]}
      >
        <AffordabilityCalculator />
      </ToolPage>
    </>
  );
}
