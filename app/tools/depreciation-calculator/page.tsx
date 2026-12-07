import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { DepreciationCalculator } from "@/components/tools/depreciation-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car depreciation estimator",
  description:
    "Estimate how much value a car may lose over time and what depreciation costs per month. An illustrative model, not a market valuation.",
  path: "/tools/depreciation-calculator",
});

export default function DepreciationCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car depreciation estimator",
          description:
            "An illustrative model of car value retention, annual depreciation and monthly cost of ownership.",
          path: "/tools/depreciation-calculator",
        })}
      />
      <ToolPage
        slug="depreciation-calculator"
        title="Car depreciation estimator"
        description="Depreciation is usually the largest cost of car ownership, and the one nobody puts on a forecourt sticker. This model shows how value may fall over the years you plan to keep the car."
        related={["finance-calculator", "running-cost-calculator", "compare"]}
        howItWorks={
          <>
            <p>
              The model applies an annual retention rate to the price when new. A retention rate
              of 80% means the car is assumed to be worth 80% of its previous year&apos;s value
              after each year. The rates are editorial assumptions: strong (86%), typical (80%)
              and weak (72%). The fuel type applies a small adjustment — hybrid +1 percentage
              point, electric −2 points — because electric residual values have been less
              predictable, not because every EV depreciates faster.
            </p>
            <p>
              Annual mileage is modelled separately. Above 8,000 miles a year, the estimate
              applies a penalty of up to 22% at very high mileage. That penalty is deliberately
              simple; real buyers care about condition, history and the specific model as much as
              the odometer.
            </p>
            <p>
              The year-by-year table shows the modelled value at each age and the loss in that
              year. The monthly figure is the total value lost over your chosen holding period
              divided by the number of months. It is a cost of ownership, not a bill you receive.
            </p>
            <h3>Why the estimate can be wrong</h3>
            <p>
              Used-car prices move with supply, interest rates, fuel prices, model updates and
              local demand. A facelift, a reliability reputation, a popular colour or a rare trim
              can change the real resale value by thousands. No live valuation data is connected
              to this tool. Treat the result as a way to compare scenarios, not as a price you
              should expect to achieve.
            </p>
          </>
        }
        assumptions={[
          "The price entered is the price when new. Using a used purchase price in that field will overstate depreciation.",
          "Retention profiles are editorial assumptions, not forecasts or market averages.",
          "Mileage applies a simple penalty above 8,000 miles a year, capped at 22%.",
          "Fuel-type adjustments are illustrative and do not reflect a specific model's residual performance.",
          "No live market data or valuation API is connected; this is not a trade, private-sale, insurance or finance settlement valuation.",
          "The model ignores condition, service history, specification, colour and local demand, all of which can materially change a real sale price.",
        ]}
      >
        <DepreciationCalculator />
      </ToolPage>
    </>
  );
}
