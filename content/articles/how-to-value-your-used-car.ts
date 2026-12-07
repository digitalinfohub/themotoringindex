import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "how-to-value-your-used-car",
  title: "How to value your used car without guessing",
  standfirst:
    "Online price guides are a starting point, not an answer. A realistic value comes from the exact car, its history and what comparable cars are actually being advertised at.",
  category: "selling-advice",
  section: "guides",
  image: "/img/finance-desk.jpg",
  imageAlt: "Car keys, a calculator and paperwork on a desk",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-11-12",
  readingMinutes: 8,
  tags: ["selling", "valuation", "used cars", "pricing", "depreciation"],
  takeaways: [
    "A valuation range is more useful than a single figure; the condition and history of your car decide where it sits.",
    "Use advertised prices for similar cars, then adjust for mileage, specification, condition and history.",
    "Private sale, trade-in and dealer forecourt prices are three different numbers for the same car.",
    "Never rely on one guide, and never let a buyer's first offer set your expectation.",
  ],
  body: `Every seller wants a single number: what is my car worth? The honest answer is that there is a range, and where your car sits within it depends on evidence. Two cars of the same age and model can differ by thousands of pounds because of mileage, service history, specification and condition.

Understanding how the range is built will help you set an asking price that attracts viewings without leaving money on the table.

## Why the online guides disagree

Valuation tools use different data. Some are built from trade auction results, some from advertised retail prices, and some from a mixture of both. They may assume a standard mileage, a particular trim and a clean history. The result is an average for a car that may not be yours.

Treat a guide as a sanity check. If your own research produces a number wildly different from several guides, find out why before you advertise.

## Start with the exact car

Write down the specification precisely: make, model, trim, engine or battery, gearbox, year, registration date, mileage, fuel type and colour. Note the optional equipment that matters to buyers of this model: a heat pump on an electric car, a sunroof, a tow bar, a premium audio system, a warrantied replacement battery.

Then list the history: number of owners, service intervals and who did the work, MOT advisories, accident repairs, warranty remaining, tyres and recent maintenance. This is the evidence that moves a car up or down the range.

## Research comparable cars

Search for cars of the same model, generation and approximate age. Look at what they are advertised for, not just what a guide says. Make a simple table of five to ten examples with price, mileage, year and key specification.

You will quickly see the shape of the market. Low-mileage cars with full history sit at the top; high-mileage or incomplete-history cars sit lower. Cars with desirable options command a premium. Cars with damage or a chequered history sit below the rest.

Remember that advertised prices are asking prices. A car may sell for less, or may not sell at all. A private buyer will compare your car with others and use the differences to negotiate. Price at the top of the range only if you can justify it.

## Adjust for mileage and condition

Mileage matters, but it is not linear. A well-maintained car with higher mileage can be a better buy than a low-mileage car that has sat unused. Buyers know this, and so should you.

Condition is where the biggest adjustments happen. Kerbed wheels, scuffed bumpers, worn tyres, a warning light, a damp smell or a noisy exhaust all reduce the number a buyer will pay. Be honest with yourself about the car's flaws before you set the price; a buyer will be.

Service history is the other major factor. A complete, consistent record with receipts is worth more than a stamped book with gaps. If the car has had a major service, cambelt or battery replacement recently, say so and show the invoice.

## Three prices, three purposes

It helps to know which number you are looking for:

- **Private sale price:** what a retail buyer will pay you directly. Usually higher than a trade offer, lower than a dealer's forecourt price.
- **Trade or part-exchange value:** what a dealer will give you, allowing for reconditioning, warranty and margin.
- **Forecourt retail price:** what a dealer will advertise the car for after preparation. This is the highest number and the least relevant to a private seller.

A dealer's offer is not an insult because it is lower than the private price; it reflects the risk and cost the dealer takes on. A private buyer's offer is also not the same as your asking price. Knowing which number you are negotiating helps you stay calm.

## Think about depreciation and timing

Cars lose value fastest early in life and more slowly later, but the pattern varies by model, fuel type and demand. Convertibles and sports cars may sell better in spring and summer; four-wheel-drive cars may attract more interest before winter. Electric cars have seen volatile values as the market matures.

If you are not in a hurry, you can wait for the right buyer. If you are, price closer to the lower end of the range and be prepared to accept a sensible offer. The worst outcome is usually a car that sits unsold for weeks while its MOT, insurance and tax costs continue.

## When to accept less

A lower offer can be sensible if it closes the deal quickly, if the buyer is paying without finance or part exchange, or if the car has a fault you would otherwise need to fix. It is not sensible if the buyer is using a minor issue to reopen a price you already agreed, or if the offer is conditional on something you cannot verify.

Never accept a price that depends on a payment method you do not trust. A higher offer from an unreliable buyer is worth less than a lower offer from a straightforward one.

## Use the tools, then use your judgement

Our [vehicle valuation page](/buying-selling/valuation) gives an indicative range based on the details you enter, with a clear explanation of what it can and cannot tell you. It is a guide, not a market quote. Use it alongside real comparable adverts and your own knowledge of the car.

Then set a price you can defend with evidence: the specification, the history, the condition and the market. That is a more useful number than any single online estimate.`,
  related: [
    "how-to-sell-your-car-privately",
    "selling-to-a-dealership",
    "part-exchange-explained",
  ],
  sources: [
    {
      label: "GOV.UK — Check MOT history and vehicle details",
      url: "https://www.gov.uk/check-mot-history",
    },
  ],
  disclaimer:
    "Valuations are indicative and not a formal appraisal or an offer to buy. Actual sale prices depend on the vehicle, its history, local demand and negotiation.",
};

export default article;
