import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "vehicle-history-checks-explained",
  title: "Vehicle history checks explained",
  standfirst:
    "A history check is the cheapest insurance in used-car buying. It is also frequently misunderstood — here is what it can and cannot tell you.",
  category: "buying-advice",
  section: "guides",
  image: "/img/workshop.jpg",
  imageAlt: "Illustrative photograph of a car being inspected in a workshop",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-11-02",
  readingMinutes: 8,
  tags: ["vehicle history", "used cars", "MOT", "write-offs"],
  takeaways: [
    "A history check can reveal outstanding finance, recorded write-offs, theft markers and mileage inconsistencies.",
    "It cannot tell you whether the engine, clutch or suspension is about to fail.",
    "The MOT history on GOV.UK is free and often more revealing than a paid report.",
    "Always check that the VIN and V5C details match the actual car.",
  ],
  body: `A vehicle history check is a database search, not a physical inspection. It can reveal facts that the seller may not volunteer, and it can save you from a car that is technically owned by a finance company or has been rebuilt after a serious crash. It cannot tell you whether the car is mechanically sound.

Understanding the difference is the key to using one well.

## What a check can reveal

A comprehensive history check typically searches for:

- **Outstanding finance.** If the car is security for a loan, the lender may have a claim on it. Buying it without clearing that finance can leave you with a car you do not legally own.
- **Insurance write-offs.** Records show whether the car has been declared a total loss and later repaired.
- **Theft markers.** A car reported stolen may be recovered and returned to its keeper, but the marker can cause problems.
- **Mileage discrepancies.** Several sources are cross-referenced to flag inconsistent mileage.
- **Vehicle identity.** Checks against the DVLA record, VIN and registration.
- **Import and export markers.** A car imported from another market may have a different specification or history.

Some checks also include a guarantee. Read the terms: the cover is usually limited to the information in the report and requires you to have followed the provider's process.

## The free checks you should always do

The MOT history service on GOV.UK is free and invaluable. It shows:

- Test dates, results and recorded mileage.
- Advisories, including tyres, brakes, suspension and corrosion.
- Failures and the defects that caused them.

Look for patterns. A car with the same advisory for three years suggests an owner who ignored it. A large mileage jump between tests, or a gap in the record, deserves an explanation.

Check the vehicle tax status and MOT expiry on GOV.UK as well. A car advertised as “taxed and MOT'd” should match the official record.

## Write-off categories

When an insurer declares a car a total loss, it is assigned a category. The categories changed in 2017:

- **Category A:** scrap only; the shell must be crushed.
- **Category B:** the body shell must be crushed, but some parts can be reused.
- **Category S:** structurally damaged but repairable. The car can return to the road after repair.
- **Category N:** non-structural damage, such as cosmetic or electrical damage.

A Cat S car may be perfectly safe if repaired properly, but it will usually be worth less and may be harder to insure. A Cat N car can be a good value buy, but the damage and repair should be documented. Neither category is automatically a reason to walk away; an undocumented repair is.

Some older cars may carry the pre-2017 Cat C or Cat D markers. The same caution applies.

## Mileage and clocking

Clocking — reducing a car's recorded mileage — is less common than it once was, but it still happens. Warning signs include:

- A mileage figure that looks low for the age and condition.
- Worn pedals, a shiny steering wheel or a sagging driver's seat in a low-mileage car.
- Service records with inconsistent mileage.
- An MOT history with a gap or an implausible jump.

Digital mileage is stored in several modules on modern cars, and a determined clocker can alter more than the dashboard. A history check and a careful look at the service record are your best defence.

## The V5C and VIN

The V5C is not proof of ownership, but it is the official record of the registered keeper. Check that:

- The seller's name and address match the document and the viewing location.
- The vehicle identification number (VIN) on the document matches the VIN stamped on the car.
- The document is the latest version and not a photocopy.
- The vehicle details — colour, engine, model — match the car.

If the V5C is missing, the seller can apply for a replacement, but you should be cautious. A missing V5C can indicate a disputed ownership or a lost document; either way, do not pay until it is resolved.

## What a check cannot tell you

A history check will not reveal:

- A worn clutch or a failing turbo.
- Corrosion that has not been recorded.
- A poorly repaired accident that was never reported to an insurer.
- The quality of the servicing.
- Whether the seller is honest.

That is why a history check sits alongside a physical inspection, not instead of one. Use our [inspection checklist](/tools/inspection-checklist) on the day, and if you are not confident, pay a qualified mechanic to inspect the car.

## The order of operations

1. Get the registration and VIN from the seller.
2. Run the free MOT and tax checks.
3. Run a paid history check if the car is a serious candidate.
4. Verify the VIN and V5C in person.
5. Inspect the car and test drive it.
6. Agree the price and complete the paperwork.

A history check costs a small fraction of a repair bill. Do it before you fall in love with the car.`,
  sources: [
    {
      label: "GOV.UK — check the MOT history of a vehicle",
      url: "https://www.gov.uk/check-mot-history",
    },
    {
      label: "GOV.UK — vehicle tax and MOT status",
      url: "https://www.gov.uk/check-vehicle-tax",
    },
  ],
  disclaimer:
    "History check providers differ in coverage. This guide is general information, not a guarantee of any vehicle's condition or title.",
};

export default article;
