import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { OwnershipBudgetPlanner } from "@/components/tools/ownership-budget-planner";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car ownership budget planner",
  description:
    "Build a full annual budget for car ownership: finance, insurance, fuel or charging, tax, servicing, MOT, tyres, parking and repairs. Free and private.",
  path: "/tools/ownership-budget-planner",
});

export default function OwnershipBudgetPlannerPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car ownership budget planner",
          description:
            "An annual and monthly car ownership budget planner covering finance, insurance, energy, tax, servicing, MOT, tyres, parking, breakdown cover and repairs.",
          path: "/tools/ownership-budget-planner",
        })}
      />
      <ToolPage
        slug="ownership-budget-planner"
        title="Car ownership budget planner"
        description="A full-year view of what the car takes out of your account, including the bills that do not arrive every month. See the total, the monthly set-aside and the biggest line."
        related={[
          "running-cost-calculator",
          "savings-calculator",
          "affordability-calculator",
        ]}
        howItWorks={
          <>
            <p>
              Add up the annual amount for each category — finance payments, insurance, fuel or
              electricity, vehicle tax, servicing, MOT, tyres, parking, breakdown cover, a
              repairs buffer and anything else. The planner totals them, divides by twelve for a
              monthly set-aside and by 52 for a weekly equivalent.
            </p>
            <p>
              The allocation panel shows each cost as a share of the total, so the categories
              that actually drive your ownership bill are visible rather than buried. If you add
              a net monthly income, the planner also shows what proportion of it motoring
              consumes.
            </p>
            <p>
              Depreciation is not included by default because it is not a cash bill during the
              year. If you want a total-cost view, estimate the value the car will lose over
              twelve months and enter it under Other. That gives a more honest long-run cost
              without pretending depreciation is a monthly payment.
            </p>
          </>
        }
        assumptions={[
          "The finance field is an annual total. Leave it at 0 if the car is owned outright, or enter 12 × your monthly payment if it is financed.",
          "Vehicle tax defaults to the 2026/27 standard rate of £200 for cars registered after April 2017. The £440 expensive-car supplement can apply for five years above £40,000 (above £50,000 for electric cars), and older cars follow different CO2 bands.",
          "The MOT default of £54.85 is the DVSA maximum fee for a car. Repairs, retests and parts are separate.",
          "Insurance is an editable placeholder, not an average or a quote. Your premium depends on the driver, address, vehicle and cover.",
          "Depreciation, major mechanical failures and accident excesses are not included unless you enter them. The planner covers predictable cash costs, not every possible event.",
          "Nothing you type is stored or transmitted. The calculation runs in your browser and resets when the page is reloaded.",
        ]}
      >
        <OwnershipBudgetPlanner />
      </ToolPage>
    </>
  );
}
