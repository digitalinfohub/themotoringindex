import type { Metadata } from "next";
import { ToolPage } from "@/components/tools/tool-page";
import { RentalCostCalculator } from "@/components/tools/rental-cost-calculator";
import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata, toolSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car rental cost calculator",
  description:
    "Add up the real cost of hiring a car: hire charge, insurance, deposit, mileage allowance, excess miles, fuel and extras. No booking, no live prices.",
  path: "/tools/rental-cost-calculator",
});

export default function RentalCostCalculatorPage() {
  return (
    <>
      <JsonLd
        data={toolSchema({
          name: "Car rental cost calculator",
          description:
            "An illustrative car-hire cost calculator covering daily rate, insurance, refundable deposit, mileage allowance, excess miles, fuel and additional fees.",
          path: "/tools/rental-cost-calculator",
        })}
      />
      <ToolPage
        slug="rental-cost-calculator"
        title="Car rental cost calculator"
        description="Hire quotes are rarely the whole cost. Build up the real total, keep the refundable deposit separate and see where the extras come from."
        related={[
          "ownership-budget-planner",
          "running-cost-calculator",
          "compare",
        ]}
        howItWorks={
          <>
            <p>
              The calculator multiplies the daily rate and the daily insurance by the number of
              days, then applies the excess-mileage rate only to the miles above the included
              allowance. Fuel or charging and any additional fees are added to produce the total
              spend.
            </p>
            <p>
              The deposit is deliberately excluded from the total spend. In most rentals it is
              authorised or held on a credit card, then released after return; it is not a hire
              charge. The calculator shows it separately so a large hold is not mistaken for the
              cost of the rental.
            </p>
            <p>
              Enter 0 for included miles if the rate has unlimited mileage. The calculator treats
              this as no mileage cap and will not add an excess charge. A second total shows what
              the rental would cost if you stayed within the allowance, which is the right
              comparison when choosing between rates.
            </p>
          </>
        }
        assumptions={[
          "All rates are illustrative inputs. The Motoring Index does not check availability, act as a broker or display live rental prices.",
          "Insurance sold at the desk varies widely, as does the excess. Check whether the cover includes windscreen, tyres, underbody and liability, and whether a separate excess-reduction product is needed.",
          "A deposit is a hold, not a fee. The amount blocked, the release time and the payment method are set by the rental company's terms.",
          "Mileage allowances, excess-mileage rates, fuel return policies and age surcharges differ by company, location and vehicle. Read the specific agreement before booking.",
          "Fuel or charging is your estimate. A full-to-full policy and a prepaid fuel option can produce very different final costs.",
          "The total excludes anything not entered, including congestion charges, fines, tolls, cleaning fees and damage excesses.",
        ]}
      >
        <RentalCostCalculator />
      </ToolPage>
    </>
  );
}
