import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "what-drives-uk-car-prices",
  title: "What really drives UK car prices",
  standfirst:
    "New and used prices are shaped by far more than supply and demand. Finance costs, regulation, fleet cycles and the way cars are sold all feed into the number on the windscreen.",
  category: "industry-insights",
  section: "news",
  image: "/img/dealership.jpg",
  imageAlt: "Rows of cars on a British dealership forecourt on an overcast day",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-10-05",
  readingMinutes: 9,
  tags: ["pricing", "market", "finance", "depreciation", "buying"],
  takeaways: [
    "Monthly payments, not list prices, drive most private new-car decisions.",
    "Used prices depend heavily on how much ex-fleet supply reaches the market.",
    "Regulation and taxation change the relative cost of different cars.",
    "Negotiate the total cost of finance, not just the sticker price.",
  ],
  body: `Car pricing looks simple: a manufacturer sets a list price, a dealer offers a discount, and a buyer pays. In practice, the number you pay is the result of several overlapping systems — manufacturing costs, finance rates, regulation, fleet buying, currency and the age of the car.

Understanding those forces will not tell you what a car will be worth next year. It will help you recognise when a deal is genuinely good, and when a low monthly payment is hiding an expensive contract.

## The list price is a starting point

Manufacturers publish a recommended retail price, but few private buyers pay it in cash. Discounts, deposit contributions, finance subsidies and pre-registration all change the effective price. The list price still matters because it determines vehicle tax supplements, insurance groupings and residual values.

For 2026/27, cars registered after April 2017 pay a standard VED rate of £200 a year. Cars with a list price above £40,000 — £50,000 for electric cars — also pay a £440 supplement for five years from the second tax payment. That supplement is based on the original list price, so a used car can carry it long after its value has fallen.

This is one reason a heavily discounted new car can still be expensive to tax. Check the list price and first-registration date, not just the price you negotiate.

## Finance shapes the market

Most new cars are bought on finance, and the monthly payment has become the primary measure of affordability. That changes behaviour. A manufacturer can subsidise a finance rate, lengthen the term or set a higher balloon payment to bring the monthly figure down without reducing the list price.

The result is that two cars with similar prices can have very different total costs. A low monthly payment over a long term with a large final payment may look affordable but leave little equity. A higher monthly payment on a shorter term may cost less overall.

Our guide to [PCP and HP finance](/guides/understanding-pcp-and-hp-car-finance) explains the mechanics. The key point for pricing is that the finance terms are part of the price, and they are negotiable in a way that the list price sometimes is not.

> A discount of a few hundred pounds is trivial next to a two percentage point difference in APR over four years.

## Used prices follow fleet cycles

The used market is supplied by three main sources: private part-exchanges, dealer stock and ex-fleet vehicles. The fleet channel is the largest and the least visible to private buyers. When large leasing companies defleet in volume, the supply of two- and three-year-old cars rises, and prices soften.

That cycle can matter more than any single model's reputation. A car that was popular on company schemes may be plentiful and cheap at three years old; a car that was rare new may hold its value simply because supply is thin.

Condition and history still separate individual cars. Two identical models can differ substantially in price because of mileage, service history, specification, accident damage and the number of previous owners.

## Regulation and taxation

Emissions rules, safety requirements and local restrictions all affect what manufacturers build and what buyers pay. Cars that meet stricter standards cost more to develop, and that cost is recovered through prices. Electric cars benefit from favourable company-car tax treatment, which supports fleet demand and, eventually, used supply.

Tax changes can move the market quickly. The introduction of vehicle tax for electric cars changed the annual cost of ownership, and the expensive-car supplement affects high-list-price models regardless of fuel type. Company-car tax rates influence which cars fleets choose, which in turn influences what appears on the used market a few years later.

## Insurance and repair costs

Insurance has become a larger part of the ownership equation. Repair costs, parts availability, theft rates and the complexity of modern bumpers and sensors all feed into premiums. A car that looks affordable to buy can be expensive to insure, particularly for younger drivers.

This is why a quote for the exact model and trim is essential before buying. Group ratings are a guide, but insurers price on their own claims experience. A small difference in specification — larger wheels, a more powerful engine, a popular theft target — can change the premium significantly.

## What it means for buyers

Ignore the headline price until you have calculated the total cost: deposit, monthly payments, final payment or balloon, interest, insurance, tax, servicing, tyres and energy. Then compare that with the car's likely value when you sell.

Consider nearly new instead of new. A car that is a year old has taken its steepest depreciation, and the remaining warranty may still cover you. Consider pre-registered cars, but check the registration date, mileage and warranty start.

Before you sign anything, collect:

- An insurance quote for the exact registration
- The APR, term, deposit contribution and final balloon payment
- The total amount payable, not just the monthly figure
- The original list price and first-registration date for tax

When you negotiate, ask for those numbers in writing and compare the total amount payable across offers, not just the monthly figure.

Finally, remember that prices are local. The same car can be priced differently in different parts of the country, and a private sale can be better value than a forecourt — with fewer protections. Our [car finder](/tools/car-finder) and [valuation guide](/buying-selling/valuation) are designed to help you compare.

The market will always have noise. The buyers who do well are the ones who separate the price they are quoted from the cost they will actually pay.`,
  related: [
    "why-small-cars-are-back",
    "used-ev-prices-what-buyers-should-know",
    "understanding-pcp-and-hp-car-finance",
  ],
  sources: [
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "This is general information, not financial advice. Finance terms, tax and prices vary by vehicle and provider; check the specific quotation and contract.",
};

export default article;
