import type { Metadata } from "next";
import Link from "next/link";
import { ToolPage } from "@/components/tools/tool-page";
import { FuelCostCalculator } from "@/components/tools/fuel-cost-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";
import { ukReference } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Fuel cost calculator",
  description:
    "Work out the fuel cost of a journey or a year of driving from your own mpg, mileage and pump price. Free and UK-specific.",
  path: "/tools/fuel-cost-calculator",
});

export default function FuelCostCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Fuel cost calculator",
          description:
            "Estimate journey and annual petrol or diesel costs from distance, mpg and price per litre.",
          path: "/tools/fuel-cost-calculator",
        })}
      />
      <ToolPage
        slug="fuel-cost-calculator"
        title="Fuel cost calculator"
        description="A quick, honest answer to what a journey costs in fuel — and what the same car costs over a year. Everything is editable, so use your own pump price and real-world economy."
        related={["running-cost-calculator", "ev-charging-calculator", "rental-cost-calculator"]}
        howItWorks={
          <>
            <p>
              UK fuel economy is quoted in miles per imperial gallon. One imperial gallon is
              4.54609 litres. The calculator divides your journey distance by your mpg to get
              gallons, converts to litres, then multiplies by the price per litre. The annual
              figure does the same with your annual mileage.
            </p>
            <p>
              Pence per mile is the journey cost divided by the distance, multiplied by 100. It
              is a useful number for comparing cars and for checking whether a longer route at a
              cheaper price is actually worth it. The sensitivity row shows the same journey if
              fuel costs 10p a litre more.
            </p>
            <h3>Use real-world economy</h3>
            <p>
              Official economy figures are produced on a laboratory test cycle. A car that
              returns 55mpg on paper may return 45mpg on a cold commute, or 60mpg on a steady
              motorway run. If you know your car&apos;s actual figure from brim-to-brim
              calculations, use it. The result will be more useful than any label.
            </p>
            <p>
              The default prices are UK station averages dated {ukReference.lastChecked}, seeded
              from public fuel-price data. They are not live and they are not a quote. Edit them
              to match the forecourt you use; supermarket and motorway prices can differ
              substantially.
            </p>
            <h3>What is not included</h3>
            <p>
              Fuel is only one cost of driving. Tyres, servicing, insurance, tax, depreciation,
              parking and tolls are separate. Use the{" "}
              <Link href="/tools/running-cost-calculator">running cost calculator</Link> for the full
              picture, and the{" "}
              <Link href="/tools/ev-charging-calculator">EV charging calculator</Link> if you are
              comparing an electric car.
            </p>
          </>
        }
        assumptions={[
          "The calculator uses imperial gallons: 1 gallon = 4.54609 litres.",
          "MPG is the figure you enter. It is not a tested or guaranteed economy figure.",
          "Fuel price is the price per litre you enter, including VAT as displayed at the pump.",
          "Annual cost assumes the same price and the same economy for every mile.",
          "The calculation excludes tyre wear, servicing, depreciation, insurance, tax, parking, tolls and any other ownership cost.",
          "Default fuel prices are UK averages on 7 December 2026 and are editable; they are not live prices.",
        ]}
      >
        <FuelCostCalculator />
      </ToolPage>
    </>
  );
}

