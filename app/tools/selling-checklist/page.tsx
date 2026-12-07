import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { SellingChecklist } from "@/components/tools/selling-checklist";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car selling checklist",
  description:
    "A free 24-point checklist for selling a used car in the UK: preparation, photographs, documents, advertising, viewings, payment and DVLA notification. Progress saves in your browser.",
  path: "/tools/selling-checklist",
});

export default function SellingChecklistPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car selling checklist",
          description:
            "A 24-point interactive checklist for preparing, advertising and safely selling a used car in the UK, including documents and payment checks.",
          path: "/tools/selling-checklist",
        })}
      />
      <ToolPage
        slug="selling-checklist"
        title="Car selling checklist"
        description="Everything to prepare, photograph, document and verify before you advertise a car — plus the payment checks that matter before the keys change hands. Tick items as you go; progress stays in this browser."
        related={["inspection-checklist", "depreciation-calculator", "ownership-budget-planner"]}
        howItWorks={
          <>
            <p>
              The checklist follows the sale in order: prepare the car, photograph it honestly,
              assemble the documents, write the advert, manage viewings and payment, then finish
              the DVLA and insurance administration. Work through it before the first enquiry so
              you are not making decisions under pressure.
            </p>
            <p>
              Each item explains the practical detail behind it. For example, a V5C does not show
              outstanding finance — a separate settlement or history check is needed — and a bank
              transfer is not complete simply because the buyer shows you a screenshot. Use the
              ticks to track what you have done; they are not a legal record of sale.
            </p>
            <p>
              Keep a written bill of sale, complete the V5C new-keeper section and notify DVLA
              immediately. Vehicle tax does not transfer with the car, so the buyer must tax it
              before driving away, and you should cancel or transfer your insurance.
            </p>
            <p>
              If you are part-exchanging instead of selling privately, the dealer will usually
              handle the V5C and settlement. Confirm the figures in writing and check that any
              finance on your current car is cleared as part of the deal.
            </p>
          </>
        }
        assumptions={[
          "The checklist is practical guidance for a private sale in England, Scotland and Wales; rules differ in Northern Ireland.",
          "Progress is stored only in your browser's local storage and is not sent to The Motoring Index or any third party.",
          "A V5C is not proof that finance has been settled. Obtain a written settlement figure from the lender and confirm the process.",
          "DVLA notification and vehicle tax are the seller's and buyer's legal responsibilities; this checklist does not replace official guidance.",
          "No payment method is risk-free. Confirm cleared funds in your own account before releasing the car, keys or documents.",
          "This is not legal or financial advice, and it does not guarantee that a sale will be free of fraud or dispute.",
        ]}
      >
        <SellingChecklist />
      </ToolPage>
    </>
  );
}
