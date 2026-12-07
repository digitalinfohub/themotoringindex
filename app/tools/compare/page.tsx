import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { CompareCars } from "@/components/tools/compare-cars";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";
import { vehicles } from "@/lib/vehicles";

export const metadata: Metadata = buildMetadata({
  title: "Car comparison tool",
  description:
    "Compare two or three cars side by side: price, power, economy, electric range, boot space, warranty and more. Free, independent and drawn from a structured UK reference catalogue.",
  path: "/tools/compare",
});

type Props = {
  searchParams: Promise<{ cars?: string | string[] }>;
};

export default async function ComparePage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = Array.isArray(params.cars) ? params.cars[0] : params.cars;
  const initialIds = (raw ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter((id) => vehicles.some((vehicle) => vehicle.id === id))
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car comparison tool",
          description:
            "A side-by-side UK vehicle specification comparison covering price, power, efficiency, range, practicality and warranty.",
          path: "/tools/compare",
        })}
      />
      <ToolPage
        slug="compare"
        title="Car comparison tool"
        description="Put two or three cars side by side and look at the differences that matter. Every figure comes from our structured reference catalogue, and the tool will not tell you which car to buy."
        related={[
          "running-cost-calculator",
          "affordability-calculator",
          "depreciation-calculator",
        ]}
        howItWorks={
          <>
            <p>
              Select up to three vehicles from the reference catalogue. The table compares the
              same fields for every car, using manufacturer-published specifications rounded for
              readability.
            </p>
            <p>
              In each numeric row, the strongest figure is marked. For price and acceleration the
              lowest figure is strongest; for space, range and warranty the highest is. Marks are
              per row, not an overall score.
            </p>
            <p>
              The neutral guidance panel identifies which car leads on individual measures, such
              as the largest boot or longest electric range. Those are prompts for your own
              priorities, not recommendations.
            </p>
            <p>
              Your selection is written into the page address, so a comparison can be bookmarked
              or shared. Nothing is sent to a server or stored.
            </p>
          </>
        }
        assumptions={[
          `The catalogue covers ${vehicles.length} current UK models. It is a research tool, not a live marketplace.`,
          "Prices are indicative manufacturer list prices ('from' figures), not dealer offers, finance quotes or used values.",
          "Specifications are manufacturer-published and rounded; real-world economy, range and performance will vary.",
          "Battery capacity and CO₂ figures are shown for information and are not marked as 'best' because they are not universally better or worse.",
          "Insurance groups, servicing costs and residual values are not included; check these separately for the exact variant.",
          "A car that leads one row may trail another. The tool deliberately does not produce an overall winner.",
        ]}
      >
        <CompareCars initialIds={initialIds} />
      </ToolPage>
    </>
  );
}
