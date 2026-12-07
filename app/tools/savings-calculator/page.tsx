import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/tools/tool-page";
import { SavingsCalculator } from "@/components/tools/savings-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car savings calculator",
  description:
    "Work out how long it takes to save for a car deposit, what to put aside each month, and how different timelines change the plan. Free, no sign-up.",
  path: "/tools/savings-calculator",
});

export default function SavingsCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car savings calculator",
          description:
            "Calculate the time and monthly contribution needed to reach a car deposit target, with alternative timelines.",
          path: "/tools/savings-calculator",
        })}
      />
      <ToolPage
        slug="savings-calculator"
        title="Car savings calculator"
        description="A deposit target is easier to hit when the plan is a monthly amount rather than a wish. This calculator shows how long your current pace takes, and what it would take to get there sooner."
        related={["affordability-calculator", "finance-calculator", "running-cost-calculator"]}
        howItWorks={
          <>
            <p>
              The target is the deposit you want to put down, capped at the price of the car. The
              calculator subtracts what you have already saved and treats the rest as the amount
              to fund. It assumes you add the same amount at the end of every month.
            </p>
            <p>
              If you enter an interest rate, each month&apos;s balance earns one twelfth of the
              annual rate and the new contribution is added afterwards. That is monthly
              compounding, not a promise of a particular account. At a 0% rate, the time to target
              is simply the remaining amount divided by the monthly contribution, rounded up to a
              whole month.
            </p>
            <p>
              The alternative timelines reverse the question: for 12, 24, 36 and 48 months, the
              calculator works out the contribution needed to land exactly on the target. The
              interest column is the difference between the target, your existing savings and the
              contributions you would make. A shorter timeline needs a larger monthly amount; a
              longer one costs less each month but gives the market more time to move.
            </p>
            <h3>What this plan does not include</h3>
            <p>
              Saving the deposit is only one part of buying a car. Insurance, the first service,
              tax, fuel or charging, and a small repairs fund all arrive after the keys change
              hands. Those costs are not part of this deposit calculation; use the{" "}
              <Link href="/tools/running-cost-calculator">running cost calculator</Link> to plan for
              them separately.
            </p>
          </>
        }
        assumptions={[
          "The deposit target is capped at the car price; saving more than the price is treated as a cash purchase.",
          "Contributions are assumed to be paid at the end of each month and never missed.",
          "Interest is compounded monthly at a constant annual rate. Real savings rates change and interest may be taxed.",
          "No arrangement fees, insurance, tax, maintenance or other ownership costs are included.",
          "A monthly contribution of zero cannot reach a target unless the current savings already cover it.",
          "The calculator does not recommend a savings account, a car or a deposit size. It is a planning aid, not financial advice.",
        ]}
      >
        <SavingsCalculator />
      </ToolPage>
    </>
  );
}
