import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { EvChargingCalculator } from "@/components/tools/ev-charging-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "EV charging cost calculator",
  description:
    "Calculate the cost of charging an electric car at home or in public, including charging losses and the same-session home versus public comparison.",
  path: "/tools/ev-charging-calculator",
});

export default function EvChargingCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "EV charging cost calculator",
          description:
            "An electric-car charging cost calculator using battery capacity, charge window, efficiency, charging losses and home or public electricity prices.",
          path: "/tools/ev-charging-calculator",
        })}
      />
      <ToolPage
        slug="ev-charging-calculator"
        title="EV charging cost calculator"
        description="Work out what a charging session costs, what range it adds and how the same energy compares at home and on a public charger."
        related={[
          "running-cost-calculator",
          "fuel-cost-calculator",
          "compare",
        ]}
        howItWorks={
          <>
            <p>
              The calculator starts with the usable battery capacity and the change in charge —
              for example, 64 kWh from 20% to 80% is 38.4 kWh added to the battery. It then adds
              your charging losses to find the energy drawn from the grid, because some electricity
              is lost as heat in the cable, charger and battery.
            </p>
            <p>
              Cost is the grid energy multiplied by the price per kilowatt hour you enter. Range
              added is the battery energy multiplied by your real-world miles per kWh. The home
              versus public panel applies the same grid energy and losses to both prices, so the
              comparison isolates the price difference rather than confusing it with charger
              speed.
            </p>
            <p>
              Public charging is not a single market price. Networks charge different rates by
              speed, location and payment method; some bill per minute or add idle fees. The
              public price is an editable assumption, not a quotation or a claim about any
              network.
            </p>
          </>
        }
        assumptions={[
          "The home rate defaults to the Ofgem price-cap average of 26.32p/kWh for October to December 2026, before any off-peak tariff. Edit it to your own unit rate.",
          "Public charging prices are illustrative starting points. Rapid DC charging usually costs more per kWh than home charging, and prices vary by network and location.",
          "Charging losses default to 10%. A range of roughly 5–15% is common, with worse losses in cold weather; the percentage is editable.",
          "Battery capacity is treated as usable capacity. Gross pack size is usually larger, and usable capacity may reduce as the battery ages.",
          "Efficiency should be your own real-world miles per kWh. Official WLTP range is measured on a test cycle and is usually optimistic.",
          "The estimate excludes home-charger installation, network subscriptions, parking charges and idle fees. It is not a bill or a network quote.",
        ]}
      >
        <EvChargingCalculator />
      </ToolPage>
    </>
  );
}
