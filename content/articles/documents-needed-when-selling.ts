import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "documents-needed-when-selling",
  title: "Documents you need when selling a car in the UK",
  standfirst:
    "Missing paperwork can delay a sale, undermine a buyer's trust or leave you liable for something the new owner does. This is what to have ready.",
  category: "selling-advice",
  section: "guides",
  image: "/img/key-handover.jpg",
  imageAlt: "Car keys and documents ready for a vehicle handover",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-10-02",
  readingMinutes: 8,
  tags: ["selling", "documents", "V5C", "DVLA", "MOT"],
  takeaways: [
    "The V5C is the core document; check that the details are correct before you advertise.",
    "Notify the DVLA as soon as the car is sold and keep proof of the notification.",
    "Give the buyer the history and receipts, and keep copies for yourself.",
    "If the car is financed, obtain a settlement figure and ensure the agreement is closed.",
  ],
  body: `Selling a car involves more paperwork than most sellers expect. The good news is that almost all of it is already in your possession or available online. The bad news is that a missing document can stall a sale at the worst moment, usually when the buyer is standing in your driveway with a bank transfer ready.

This guide lists what to prepare, what the buyer needs and what you should keep.

## The V5C registration certificate

The V5C, often called the log book, records the vehicle's registered keeper. It is not proof of ownership, but it is the document the DVLA uses to transfer the record.

Check that:
- your name and address are correct;
- the vehicle details match the car;
- the document is the current version and is not damaged.

If the V5C is missing, apply for a replacement before you sell. The DVLA will issue a new document, and the process takes time. Do not buy a car without a V5C, and do not sell one without it unless you are prepared to explain the circumstances clearly.

When you sell, complete the new keeper section and give it to the buyer. Keep the section for the seller if the form provides one. The exact process is set out at [GOV.UK](https://www.gov.uk/sold-bought-vehicle).

## Service history

A service book with stamps, a digital service record, or a folder of invoices all serve the same purpose: they show that the car has been maintained. Bring the whole record, not just the last invoice.

If the car has a digital record, check that the buyer can access it. Some manufacturers allow a buyer to verify the history online; others require a printout. A screenshot is better than nothing, but a proper document is better.

If there are gaps, be ready to explain them. A car with a missing service in one year is not necessarily a bad car, but a buyer will want to know why.

## MOT certificate and history

Cars over three years old need a current MOT. The certificate itself is useful, but the online MOT history is more informative because it shows advisories and failures over time.

Check the MOT history yourself before advertising. If there is an advisory that has since been repaired, have the invoice ready. If there is a failure that was repaired, the retest certificate should be available.

The buyer can check the MOT history independently at [GOV.UK](https://www.gov.uk/check-mot-history). Do not try to present a car as having a clean history if the record says otherwise.

## Finance settlement

If the car is on finance, the lender has an interest in it. You need a settlement figure, and the finance must be cleared before or at the point of sale.

There are two common routes:
- **Settle it yourself** before selling, using savings or a loan. The lender will confirm in writing that the agreement is closed.
- **Use the buyer or dealer to settle it.** A dealer can usually do this as part of a part exchange. A private buyer should not be asked to pay off your finance without a clear process and written confirmation.

Do not sell a car with outstanding finance and simply hand over the keys. The lender may still have a claim, and the buyer may be unable to register the car without difficulty.

## Receipts and repair invoices

Gather receipts for recent work: servicing, tyres, brakes, battery, cambelt, repairs. They support your asking price and reassure the buyer that the car has been looked after.

If you do not have receipts, say so. A verbal account of work is less convincing than a document, but honesty is still better than invention.

## Your identity and address

A private buyer may ask for proof of identity and address, particularly if they are paying a large sum. You are not obliged to provide documents beyond what is needed, but you should be prepared to show that you are the registered keeper and that the address matches the V5C.

For a dealer sale, you will usually need photo identification and proof of address. Ask the dealer in advance what it requires.

## The receipt

Write a simple receipt with:
- the date;
- the vehicle's make, model and registration;
- the mileage;
- the sale price;
- the buyer's name and address;
- your name and address;
- a statement that the car is sold as seen, if that reflects the agreement.

Give the buyer a copy and keep one for yourself. A receipt is not a substitute for the V5C process, but it is useful evidence if a dispute arises.

## DVLA notification

The seller should notify the DVLA immediately after the sale using the online service. This:
- updates the registered keeper;
- helps protect you from penalties and charges incurred by the new owner;
- triggers a confirmation to you.

Keep the confirmation email or reference number. If the buyer asks to handle the transfer themselves, confirm that it has actually been done. The registered keeper remains responsible until the record is updated.

## What to give the buyer

At handover, provide:
- the V5C new keeper slip;
- the service history and receipts;
- the MOT certificate or a note of the expiry date;
- both keys, if available;
- any spare parts, charging cables or accessories included in the sale;
- a copy of the receipt.

## What to keep

Keep copies of the V5C, the receipt, the DVLA notification and the finance settlement confirmation. Keep them for at least a year, and longer if there is any dispute or finance involvement.

## A note on personal data

The V5C and service records contain personal information. Give the buyer only what is needed for the car. Remove old insurance documents, parking permits and anything with your bank details from the vehicle before handover.

## The checklist

Before the buyer arrives, check that you have:
- the V5C, with correct details;
- the service history and MOT records;
- a finance settlement figure or confirmation that the car is clear;
- both keys;
- a receipt book or a printed receipt;
- the buyer's details and a safe payment method agreed.

Paperwork is not the most exciting part of selling a car. It is, however, the part that protects you after the car has gone.`,
  related: ["how-to-sell-your-car-privately", "common-car-selling-scams", "how-to-prepare-car-for-sale"],
  sources: [
    {
      label: "GOV.UK — Tell DVLA you have sold or bought a vehicle",
      url: "https://www.gov.uk/sold-bought-vehicle",
    },
    {
      label: "GOV.UK — Vehicle log book (V5C)",
      url: "https://www.gov.uk/vehicle-log-book",
    },
  ],
  disclaimer:
    "This is general guidance, not legal advice. Confirm the current DVLA requirements and, where finance is involved, obtain a settlement figure from the lender.",
};

export default article;
