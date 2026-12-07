import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "understanding-vehicle-depreciation",
  title: "Understanding vehicle depreciation",
  standfirst:
    "Depreciation is usually the largest cost of owning a new car, and the one owners notice least because it never appears on a monthly statement.",
  category: "car-finance",
  section: "guides",
  image: "/img/dealership.jpg",
  imageAlt: "Illustrative photograph of cars on a dealership forecourt",
  imageCredit: "Illustrative photography",
  author: "finance-desk",
  publishedAt: "2026-10-27",
  readingMinutes: 9,
  tags: ["depreciation", "residual values", "buying", "cost of ownership"],
  takeaways: [
    "Depreciation is the difference between what you paid and what the car is worth when you sell.",
    "The steepest fall is usually in the first year, before the car becomes used stock.",
    "Buying nearly new and keeping the car longer usually reduces the annual cost of depreciation.",
    "Depreciation is not a bill you receive; it is a cost you realise when you sell or trade in.",
  ],
  body: `A new car loses value the moment it is registered. That loss — depreciation — is often the biggest single cost of ownership, larger than fuel, insurance or servicing. Unlike those costs, it does not arrive as an invoice, which is why it is easy to ignore until the day you part-exchange and discover what the car is worth.

Understanding how depreciation works helps you buy better, keep cars for the right amount of time, and avoid overpaying for options that will be worth very little later.

## What depreciation actually is

Depreciation is the fall in a car's market value over time. It is not a fixed rate and it is not set by a formula. It is the result of supply and demand in the used market.

If you buy a car for £30,000 and sell it three years later for £16,000, the depreciation is £14,000. That is roughly £389 a month, before you have paid for fuel, insurance or servicing. For many new-car owners, that is the largest line in the budget.

Depreciation is only realised when you sell. If you keep the car for fifteen years, the annual cost falls sharply because the purchase price is spread over a much longer period.

## Why the first year costs most

A new car becomes a used car as soon as it is registered. Buyers of used cars expect a discount for the fact that it is no longer new, even if it has delivery mileage. The first owner absorbs that adjustment.

There is also a supply effect. Manufacturers and dealers often support new-car sales with discounts, deposit contributions and low-rate finance. Those incentives reduce the effective new price but do not raise the used value, which widens the gap in year one.

After the first year, depreciation usually settles into a slower, more predictable decline. The exact shape depends on the car, the market and events nobody can forecast.

## An illustrative curve, not a forecast

The table below is a deliberately simple assumption to show the shape of the problem. It is not a prediction for any specific car and should not be used as a valuation.

| Age | Assumed retained value | Value of a £30,000 car |
| --- | --- | --- |
| New | 100% | £30,000 |
| 1 year | 70% | £21,000 |
| 2 years | 60% | £18,000 |
| 3 years | 52% | £15,600 |
| 5 years | 40% | £12,000 |
| 7 years | 32% | £9,600 |

In this illustration, the car loses about £9,000 in the first year and a further £5,400 over the following two years. That is why the first owner carries the heaviest depreciation.

Real cars vary enormously. Strong-demand models can retain much more; discontinued models, unpopular fuel types and cars with a poor reliability record can retain much less. Our [depreciation calculator](/tools/depreciation-calculator) lets you test different assumptions, clearly labelled as estimates.

## What affects a car's residual value

Several factors consistently influence used values:

- **Demand for the model.** Popular, well-regarded cars hold value better than niche ones.
- **Fuel type and running costs.** Buyers of used cars are sensitive to fuel prices, tax and insurance.
- **Mileage and condition.** A full service history, clean bodywork and a documented MOT record help.
- **Specification.** Some options add value; others, particularly very personal colours or costly technology, may not.
- **Supply.** A model that was heavily discounted new or sold in large numbers can be plentiful and cheap used.
- **Brand reputation for reliability and support.** A strong warranty and dealer network can support residuals.
- **Policy.** Changes to tax, clean-air zones or EV incentives can shift demand quickly.

Electric cars deserve a note. Their residuals have been affected by rapid technology changes, price cuts on new cars and shifting policy. That can make a used EV a bargain, but it also means the depreciation curve is less predictable than for an established petrol model. Check the specific model and battery condition, not just the age.

## How to reduce the cost of depreciation

There are four practical levers.

### Buy nearly new instead of new

A car that is one or two years old has already absorbed the steepest fall. You get most of the car for materially less money. The trade-off is that you inherit the previous owner's specification and cannot choose every option.

### Keep the car longer

Depreciation is a cost per year. The longer you keep the car, the more years over which the initial loss is spread. A car kept for eight years can be far cheaper per year than a series of three-year PCP cycles.

### Choose carefully

Fashionable models with strong demand, sensible specifications and efficient engines tend to hold value better. Avoid expensive options that will not translate into resale value, and be cautious with unusual colours or highly customised interiors.

### Look after the history

A complete service history, matching tyres, clean paint and a tidy interior all support the price you will be offered. Keep receipts, especially for major work. A missing service stamp can cost more at sale than the service itself.

## Depreciation and finance

On a PCP, the balloon payment is effectively the lender's forecast of the car's future value. If the car is worth more than the balloon, you have equity to trade in. If it is worth less, you may have no equity and could owe more than the car is worth.

That is not automatically a bad deal, but it is a risk to understand before signing. A large deposit and a shorter term reduce the chance of negative equity. A long term with a small deposit increases it.

On HP or a personal loan, you own the car and absorb the depreciation directly. The loan balance may be higher than the car's value for the first year or two, which matters if you need to sell early.

## The question to ask before buying

Instead of asking "what is the monthly payment?", ask "what will this car be worth in three years, and what will it have cost me to own in that time?" Add up the expected depreciation, insurance, fuel, tax, servicing and any finance interest. Divide by the number of months you expect to keep it.

That monthly cost is the real cost of the car. It will be higher than the finance payment, and more honest.

If you are comparing two cars, our [car comparison tool](/tools/compare) shows specifications side by side, but residual values are not published for every model. Use the [depreciation calculator](/tools/depreciation-calculator) to model your own assumptions and treat the output as a planning aid, not a valuation.

## A final thought

Depreciation is not a reason to avoid new cars. It is a reason to buy deliberately. If you keep a new car for a long time and choose a model with stable demand, the annual cost can be reasonable. If you change cars every two years, depreciation will dominate your budget, whatever the monthly payment suggests.`,
  related: ["true-cost-of-owning-a-car", "car-finance-options-explained", "buying-vs-renting-a-car"],
  disclaimer:
    "This article is general information, not a valuation or financial advice. The value curve shown is an illustrative assumption, not a forecast. Actual depreciation varies by model, condition, mileage and market conditions.",
};

export default article;
