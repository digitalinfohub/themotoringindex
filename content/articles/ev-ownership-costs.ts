import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "ev-ownership-costs",
  title: "What an electric car really costs to own",
  standfirst:
    "Cheaper energy is only one line in the spreadsheet. Insurance, tyres, depreciation and the cost of charging at home all decide whether an EV saves you money.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/finance-desk.jpg",
  imageAlt: "Car keys, a calculator and paperwork on a desk",
  imageCredit: "Illustrative photography",
  author: "finance-desk",
  publishedAt: "2026-11-25",
  readingMinutes: 10,
  tags: ["running costs", "electric", "insurance", "depreciation", "ownership"],
  takeaways: [
    "Home charging is the biggest single reason EVs can be cheap to run.",
    "Insurance and tyres can be higher than for an equivalent petrol car.",
    "Depreciation, not energy, is usually the largest cost of new car ownership.",
    "Low-mileage drivers may not recover the purchase premium of an EV.",
  ],
  body: `Electric cars are often described as cheaper to run, and with home charging they usually are. But running costs are not the same as ownership costs. A car that costs pennies per mile can still be an expensive thing to own if it loses value quickly, costs more to insure or needs expensive tyres.

This guide breaks down each cost, with illustrative figures so you can see how the arithmetic works. Use your own numbers in our [running cost calculator](/tools/running-cost-calculator) before making a decision.

## The costs that change

### Energy

With home charging at the Ofgem price cap average of 26.32p/kWh for October to December 2026, a car achieving 3.5 miles/kWh costs about 7.5p per mile in electricity. On an off-peak tariff it can be considerably less; on public rapid charging at an illustrative 79p/kWh it can be more than 22p per mile.

For 8,000 miles a year, that is roughly £600 at home on the cap rate, or around £1,800 on rapid charging alone. A petrol car at 50mpg and 152.5p/litre would cost about £1,100. The EV wins clearly with home charging and loses with public rapid charging.

### Vehicle tax

Electric cars are no longer automatically exempt. For 2026/27, cars registered after April 2017 pay a standard rate of £200 a year. The £440 expensive-car supplement applies for five years to cars with a list price over £50,000 for electric cars (over £40,000 for petrol and diesel). Check GOV.UK for the exact rate for the car and registration date.

### Insurance

Insurance groups vary by model, trim and driver. Electric cars can be more expensive to insure because of higher repair costs, specialist parts and, in some cases, higher power. Do not assume an EV will be cheaper to insure than a petrol equivalent; get a quote for the exact car before you commit.

### Servicing and MOT

An EV has no engine oil, no spark plugs and no exhaust, and regenerative braking reduces brake wear. Servicing is often cheaper and less frequent, but it is not free: tyres, brakes, suspension, coolant and cabin filters still need attention. MOT testing applies from three years old, as with any car.

### Tyres

Electric cars are heavy and deliver torque instantly, which can wear tyres faster. Replacement tyres can be more expensive, particularly on larger wheels and performance models. Budget for a set earlier than you might on a petrol car.

### Home charging hardware

A home chargepoint is a one-off cost, and installation varies with the property. It is not part of the car's running cost, but it is part of the decision. If you move house, the charger may stay behind.

### Depreciation

This is usually the largest cost of new car ownership, and it is the hardest to predict. Electric cars have seen volatile residual values as the market has matured and new models have arrived with longer ranges and lower prices. A low monthly payment can hide a large depreciation hit if you sell after two or three years.

## An illustrative annual comparison

The figures below are deliberately round and clearly labelled. They are not a quote for any specific car.

| Cost | Petrol hatchback | Electric hatchback (home charging) | Electric hatchback (public charging) |
| --- | --- | --- | --- |
| Energy, 8,000 miles | £1,100 | £600 | £1,800 |
| Vehicle tax | £200 | £200 | £200 |
| Insurance | £650 | £750 | £750 |
| Servicing and MOT | £400 | £300 | £300 |
| Tyres (annualised) | £250 | £300 | £300 |
| **Annual total** | **£2,600** | **£2,150** | **£3,350** |

The electric car saves around £450 a year with home charging and costs around £750 more with public rapid charging, before depreciation and finance. Those are plausible outcomes, not guarantees. A cheaper insurance quote, a lower tariff or a smaller car can change the picture entirely.

## When an EV does not save money

An electric car may not be the cheaper option if:

- You cannot charge at home and rely on expensive public charging.
- Your annual mileage is low, so the energy saving is small relative to the purchase premium.
- The model you want has high insurance and rapid depreciation.
- You keep the car for only a short time and buy new.
- You need a large SUV or a long-range battery, both of which increase purchase price and tyre costs.

In those cases, a full hybrid or an efficient petrol car may be the more economical choice. That does not make the EV a bad car; it makes it the wrong financial decision for that buyer.

## The right way to compare

Build a total cost of ownership for each candidate: purchase price or finance cost, minus expected resale value, plus insurance, tax, servicing, tyres and energy for the miles you actually drive. Then compare the monthly figures.

Our [running cost calculator](/tools/running-cost-calculator) handles the annual costs, and the [car finance calculator](/tools/finance-calculator) shows the borrowing cost. The [depreciation estimator](/tools/depreciation-calculator) gives a sense of how value may fall, though no tool can predict the future precisely.

## The bottom line

An electric car can be the cheapest car you have ever run, or one of the most expensive, depending on how you charge it and what you buy. The energy cost gets the headlines; the ownership cost decides the outcome.`,
  related: ["ev-charging-costs-explained", "buying-an-electric-car", "petrol-vs-hybrid-vs-electric"],
  sources: [
    {
      label: "Ofgem — energy price cap unit rates",
      url: "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges",
    },
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "All figures are illustrative and editable. Insurance, energy, servicing and depreciation vary by car and driver. This is general information, not financial advice.",
};

export default article;
