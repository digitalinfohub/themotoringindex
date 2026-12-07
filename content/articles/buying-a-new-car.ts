import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "buying-a-new-car",
  title: "How to buy a new car without paying over the odds",
  standfirst:
    "A new car is a predictable purchase if you separate the price of the car from the cost of the finance, the part exchange and the extras.",
  category: "buying-advice",
  section: "guides",
  image: "/img/dealership.jpg",
  imageAlt: "Illustrative photograph of a dealership forecourt with new cars",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-10-02",
  readingMinutes: 9,
  tags: ["new cars", "car finance", "negotiation", "dealerships"],
  takeaways: [
    "Compare the total cost of the car, not the monthly payment.",
    "Brokers and Carwow-style services can reveal discounts, but check delivery charges and part-exchange values.",
    "Dealer add-ons such as paint protection and GAP insurance are usually cheaper elsewhere.",
    "Inspect the car at handover and confirm the specification matches what you ordered.",
  ],
  body: `Buying a new car should be simpler than buying used: the car is unregistered, the warranty is full, and the specification is known. The complication is commercial. Dealer finance, deposit contributions, part exchange, optional extras and add-on products are designed to be compared as a package, which makes it hard to see what you are actually paying.

The fix is to price the car and the finance separately, then compare the total.

## Decide what you need, not what is on the forecourt

Start with the car, not the deal. Choose a body style, a fuel type and a trim level that suits your journeys. A bigger battery or a more powerful engine is only worth paying for if it changes your experience; otherwise it is depreciation with a badge.

Look at the total cost of ownership, not just the list price. Insurance groups, tyre sizes, servicing intervals and residual values vary between trims of the same model. Our [running cost calculator](/tools/running-cost-calculator) helps put a monthly figure on the difference.

## Understand the three prices

Every new-car deal contains at least three numbers:

1. **The cash price of the car.** This is the starting point for comparing discounts.
2. **The finance cost.** Deposit, monthly payment, term, final payment and APR. Two deals with the same monthly payment can differ by thousands over the term.
3. **The part-exchange value.** Dealers can move money between the discount and the trade-in price, so ask for each number separately.

Ask for a written quotation that shows all three. A dealer who will not separate them is making comparison harder on purpose.

## Where discounts come from

New-car discounts vary with supply, demand, the time of year and the dealer's targets. The end of a quarter, the run-up to a registration plate change in March or September, and the launch of a facelifted model can all create room for a better deal.

Broker services and online marketplaces can give you a discounted price from a franchised dealer, often delivered through a dealer local to you. Compare the broker price with the best local quote, and check whether delivery, administration fees or a required finance product erode the saving.

Be careful with deposit contributions. A manufacturer may offer a contribution towards the deposit if you take its finance. That can be genuine value, but compare the total repayable with a personal loan or a bank loan before assuming the APR is competitive.

## PCP, HP or cash?

A PCP (personal contract purchase) keeps monthly payments lower by deferring a balloon payment to the end. At the end you can pay the balloon, hand the car back within the agreed conditions, or part-exchange it. It suits drivers who want a new car every few years and stay within the mileage limit.

Hire purchase spreads the whole cost, including interest, over the term and leaves you owning the car at the end. It usually costs more per month but has no balloon payment.

A personal loan or cash avoids the dealer finance entirely. Compare the total interest, not just the monthly figure. Our [car finance calculator](/tools/finance-calculator) shows how deposit, rate and term interact, and the [PCP and HP guide](/guides/understanding-pcp-and-hp-car-finance) explains the mechanics.

## The add-ons

Dealers make margin on add-on products. Paint protection, fabric protection, alloy wheel insurance, tyre insurance, gap insurance and extended warranties are commonly offered at the point of sale.

None of these is automatically a bad idea, but they are rarely the cheapest way to buy the cover. Check what your comprehensive insurance already includes, get comparable quotes elsewhere, and read the exclusions. GAP insurance, in particular, should be matched to the finance agreement and the car's likely value.

## Factory order or stock car?

A factory order lets you choose the specification, but it involves a longer wait and sometimes a deposit. A stock car is available sooner and may carry a bigger discount, but you may have to accept a colour or option you did not want.

If you order, get the estimated delivery date and the cancellation terms in writing. Ask what happens to your deposit if the car arrives late or the specification changes.

## Check the car at handover

Before you sign for the car, check:

- The registration, VIN and mileage match the paperwork.
- The specification matches the order, including trim, wheels and technology packs.
- The paintwork and wheels are free of damage.
- Both keys, the charging cables (if electric) and the locking wheel nut are present.
- The service book or digital service record is set up.
- The warranty start date and terms are correct.

Take photographs of any damage before you drive away and report it immediately. Once you have accepted the car, proving pre-existing damage becomes harder.

## The quiet advantage: timing

If you can be flexible, buying at the end of a quarter or before a plate change can improve your negotiating position. So can being ready to walk away. The best new-car deal is the one you can compare on paper, not the one that felt exciting in the showroom.

For a broader comparison, read our [new versus used](/guides/new-vs-used-car) guide and check the [vehicle database](/tools/car-finder) before you shortlist.`,
  sources: [
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "Finance figures are illustrative. Compare the total amount payable and APR before signing any credit agreement. This is not financial advice.",
};

export default article;
