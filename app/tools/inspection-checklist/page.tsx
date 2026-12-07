import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { InspectionChecklist } from "@/components/tools/inspection-checklist";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Used car inspection checklist",
  description:
    "A free 40-point used car inspection checklist covering bodywork, interior, tyres, brakes, history, warning lights, test drive and documents. Progress saves in your browser.",
  path: "/tools/inspection-checklist",
});

export default function InspectionChecklistPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Vehicle inspection checklist",
          description:
            "A 40-point interactive checklist for inspecting a used car before purchase, covering exterior, interior, tyres, brakes, history, warning lights, test drive and documents.",
          path: "/tools/inspection-checklist",
        })}
      />
      <ToolPage
        slug="inspection-checklist"
        title="Vehicle inspection checklist"
        description="A structured walkaround for any used car: 40 checks across the body, cabin, running gear, paperwork and test drive. Tick items as you go — progress is saved in this browser so you can come back to it."
        related={["compare", "car-finder", "selling-checklist"]}
        howItWorks={
          <>
            <p>
              The checklist is arranged in the order a viewing usually happens: exterior,
              interior, tyres and brakes, history and paperwork, then a test drive. Work through
              it with the seller present and allow at least 45 minutes. Do not dismantle
              anything or jack up a car on an unsafe surface.
            </p>
            <p>
              Each item asks you to look for a specific warning sign rather than simply confirm
              that something exists. A tick means you have completed that check and are satisfied
              with what you found — not that the defect has been ruled out. Add your own notes
              in the advert, messages or a notebook.
            </p>
            <p>
              Before you travel, check the car&apos;s MOT history on the free DVSA service and
              run an independent vehicle-history check. Those records can reveal mileage
              inconsistencies, outstanding finance, write-offs and repeated advisories that a
              visual inspection cannot.
            </p>
            <p>
              If anything feels wrong, ask a qualified mechanic to inspect the car on a ramp.
              A pre-purchase inspection typically costs far less than repairing a hidden fault,
              and a seller who resists one is telling you something useful.
            </p>
          </>
        }
        assumptions={[
          "The checklist assumes a visual and basic operational inspection by a buyer, not a mechanic's examination.",
          "Some items may not be accessible on every car; never force panels, jack a car on soft ground or remove components.",
          "Progress is stored only in your browser's local storage. It is not a submitted form and it does not reach The Motoring Index.",
          "MOT history is available from the free DVSA online service using the vehicle registration; a current MOT is not a guarantee of condition.",
          "A vehicle-history check is still required to identify outstanding finance, write-offs, theft or mileage discrepancies.",
          "This checklist is general guidance, not a warranty, a valuation or a professional roadworthiness report.",
        ]}
      >
        <InspectionChecklist />
      </ToolPage>
    </>
  );
}
