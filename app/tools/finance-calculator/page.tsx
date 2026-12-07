import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { FinanceCalculator } from "@/components/tools/finance-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car finance calculator",
  description:
    "Estimate car loan, HP and PCP-style monthly repayments, the total amount payable and the cost of borrowing. Illustrative only — not a finance quote.",
  path: "/tools/finance-calculator",
});

export default function FinanceCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car finance calculator",
          description:
            "An illustrative car finance calculator for personal loans, hire purchase and PCP-style agreements, including balloon payments.",
          path: "/tools/finance-calculator",
        })}
      />
      <ToolPage
        slug="finance-calculator"
        title="Car finance calculator"
        description="Understand what a finance agreement actually costs: the monthly payment, the final balloon, the total payable and the cost of credit. Enter your own numbers rather than a dealer's headline rate."
        related={["affordability-calculator", "savings-calculator", "depreciation-calculator"]}
        howItWorks={
          <>
            <p>
              The calculator subtracts your deposit from the vehicle price to get the amount
              financed. For a personal loan or HP, that amount is repaid with interest over the
              term using the standard annuity formula: each payment covers the interest due and
              reduces the balance. For a PCP-style agreement, the final balloon is first
              discounted back to today&apos;s value at the APR, the remaining balance is
              amortised, and the balloon is added as a separate amount due at the end.
            </p>
            <p>
              The result shows the monthly payment, the total of the monthly payments, the final
              balloon, the total amount payable including the deposit, and the cost of credit.
              The term comparison keeps the same APR and balloon to show how stretching the
              agreement lowers the monthly figure but usually raises the total interest.
            </p>
            <h3>APR and interest are not the same thing</h3>
            <p>
              APR (annual percentage rate) is a standardised way of expressing the cost of
              borrowing, including most fees, as a yearly rate. It is not simply the interest
              rate written on the agreement, and it is not the same as a flat rate. A
              representative APR is an example, not a promise: the rate you are offered depends
              on your credit history, the lender, the term, the deposit and the car.
            </p>
            <p>
              Interest is the charge for borrowing the money. The cost of credit is the total
              interest and charges you pay over the life of the agreement. Paying a larger
              deposit reduces the amount financed and therefore the interest, but it also uses
              cash you might need for insurance, repairs or an emergency fund.
            </p>
            <h3>Personal loans, HP and PCP</h3>
            <p>
              A personal loan is unsecured. You own the car immediately and repay the lender on a
              fixed schedule; the car is not collateral, but the debt survives if you sell it.
              Hire purchase is secured against the car. You usually own it only after the final
              payment, and the lender can repossess it if you default.
            </p>
            <p>
              A PCP is a hire-purchase-style agreement with a large optional final payment, often
              called a balloon or guaranteed future value. Monthly payments are lower because you
              are only financing the expected depreciation, not the whole car. At the end you can
              pay the balloon and keep the car, refinance it, or return the car subject to
              mileage and condition limits. Excess mileage and damage charges can be significant.
            </p>
            <h3>Total cost of borrowing</h3>
            <p>
              Compare offers on the total amount payable, not the monthly payment alone. A cheap
              monthly figure over a long term can cost thousands more in interest, and a PCP
              balloon is a real liability if you want to keep the car. Early settlement,
              arrangement fees, optional insurance and servicing plans are not included here;
              ask the lender for a full quotation.
            </p>
          </>
        }
        assumptions={[
          "APR is applied as a nominal annual rate with monthly compounding; some agreements use flat rates or additional fees that are not modelled.",
          "The balloon is discounted to present value at the APR before amortising, then added to total payments. Lenders set guaranteed future values using their own residual models.",
          "No arrangement fees, documentation fees, optional insurance, servicing plans, delivery charges or early-settlement rebates are included.",
          "PCP mileage limits, condition standards and end-of-contract charges are not modelled.",
          "A representative APR is not guaranteed and this tool is not a credit quotation, offer or affordability assessment.",
          "The calculator does not check affordability or credit status. Speak to a regulated lender or broker before committing.",
        ]}
      >
        <FinanceCalculator />
      </ToolPage>
    </>
  );
}
