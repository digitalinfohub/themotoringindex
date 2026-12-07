import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/tools/tool-page";
import { RunningCostCalculator } from "@/components/tools/running-cost-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car running cost calculator",
  description:
    "Estimate what a car costs to run each year and month, including fuel or electricity, vehicle tax, insurance, servicing, MOT and tyres. Free and editable.",
  path: "/tools/running-cost-calculator",
});

export default function RunningCostCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car running cost calculator",
          description:
            "An illustrative annual and monthly car running cost calculator covering fuel or charging, tax, insurance, servicing, MOT, tyres and optional finance.",
          path: "/tools/running-cost-calculator",
        })}
      />
      <ToolPage
        slug="running-cost-calculator"
        title="Car running cost calculator"
        description="The purchase price is only the start. Add up what a car actually costs to keep on the road, using your own mileage, fuel or charging rate and annual bills."
        related={[
          "fuel-cost-calculator",
          "ev-charging-calculator",
          "ownership-budget-planner",
        ]}
        howItWorks={
          <>
            <p>
              Energy costs are calculated from your annual mileage, your real-world economy and
              the price you pay. For petrol, diesel and hybrid cars the calculator converts miles
              per gallon into litres using 4.54609 litres to an imperial gallon, then applies the
              pump price. For electric cars it divides mileage by miles per kWh and applies the
              price per kilowatt hour.
            </p>
            <p>
              Annual fixed and variable costs — vehicle tax, insurance, servicing, MOT, tyres,
              parking, breakdown cover, a repairs buffer and anything else — are added to the
              energy figure. An optional monthly finance payment can be included, in which case
              it is multiplied by twelve and labelled as finance in the breakdown.
            </p>
            <p>
              The total is shown for the year, the month and the mile. It deliberately excludes
              depreciation, because depreciation is not a cash bill during the year; our{" "}
              <Link href="/tools/depreciation-calculator">depreciation estimator</Link> covers that
              separately.
            </p>
          </>
        }
        assumptions={[
          "Fuel defaults reflect UK forecourt averages on 7 December 2026 (petrol 152.5p, diesel 186.0p a litre). Electricity defaults to the Ofgem price-cap average of 26.32p/kWh for October to December 2026. All are editable.",
          "Vehicle tax defaults to the 2026/27 standard rate of £200 for cars registered after April 2017. A £440 expensive-car supplement can apply for five years to cars with a list price over £40,000, or over £50,000 for electric cars.",
          "The MOT default is the DVSA maximum fee for a car, £54.85. Garages may charge less, and repairs or retests are extra.",
          "Economy should be your own real-world figure. Official WLTP or brochure figures are usually optimistic, especially in cold weather or on short journeys.",
          "Insurance is whatever you would actually pay. It varies by driver, postcode, vehicle and cover; there is no meaningful national average to apply.",
          "Repairs, tyres and servicing are allowances, not quotes. A single unexpected fault can exceed the annual figure you enter.",
        ]}
      >
        <RunningCostCalculator />
      </ToolPage>
    </>
  );
}
