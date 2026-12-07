import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "how-to-calculate-running-costs",
  title: "How to calculate your car's running costs",
  standfirst:
    "A repeatable method beats a guess. Here is how to build an annual running cost figure from mileage, economy, insurance, tax and the bills people overlook.",
  category: "ownership",
  section: "guides",
  image: "/img/workshop.jpg",
  imageAlt: "Illustrative photograph of a car on a lift in a workshop",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-10-09",
  readingMinutes: 8,
  tags: ["running costs", "fuel", "budgeting", "ownership"],
  takeaways: [
    "Start with real annual mileage, not a guess based on the odometer.",
    "Fuel cost = miles ÷ mpg × 4.546 × price per litre.",
    "Include MOT, servicing, tyres, parking and a repair fund — not just fuel and insurance.",
    "Convert the annual total to a monthly figure so you can budget for it.",
  ],
  body: `Running costs are easy to underestimate because they arrive at different times. Fuel is paid weekly, insurance monthly or annually, servicing once a year, tyres every few years. Adding them up feels like guesswork unless you use a consistent method.

This guide gives you one. It takes about ten minutes with your paperwork and a calculator, and it produces a figure you can use to compare cars, plan a budget or decide whether to keep a car.

## Step one: establish your annual mileage

Use the odometer readings from two MOT certificates a year apart, or your service records. If you have neither, estimate from your regular journeys: commute, school run, weekly shop and visits.

Be honest. A driver who estimates 8,000 miles but actually does 14,000 will underestimate fuel, servicing and tyre wear. If you are unsure, check your last two MOT mileages.

## Step two: calculate fuel or electricity

For a petrol or diesel car, use this formula:

**Annual fuel cost = (annual miles ÷ mpg) × 4.546 × price per litre**

The 4.546 converts imperial gallons to litres. For 10,000 miles at 45mpg and 152.5p per litre:

- 10,000 ÷ 45 = 222.2 gallons
- 222.2 × 4.546 = 1,010 litres
- 1,010 × £1.525 = **£1,540 a year**

For an electric car, use miles per kWh instead:

**Annual charging cost = (annual miles ÷ miles per kWh) × price per kWh**

If a car does 3.5 miles per kWh and home electricity is 26.32p per kWh, 10,000 miles uses about 2,857kWh and costs about £752. Add charging losses of roughly 10% if you want a more conservative estimate, which gives about £827. Public rapid charging at a higher rate will increase the figure substantially.

Use your own real-world economy, not the official test figure. Most cars achieve less than the official number in normal driving, especially in winter or at motorway speed.

## Step three: list the fixed annual costs

These are the costs that do not change much with mileage:

| Cost | How to find your figure |
| --- | --- |
| Insurance | Your renewal quote, or a quote for the car you are considering |
| Vehicle tax | GOV.UK rate for the car's registration date and CO2 |
| MOT | Up to £54.85 for a car, plus any repairs |
| Breakdown cover | Your policy cost |
| Parking permit | Your council or landlord charge |
| Finance | Annual cost of repayments, if applicable |

If you are comparing cars before buying, get insurance quotes for each specific model. A difference of a few hundred pounds a year changes the comparison.

## Step four: add the wear-and-repair costs

Servicing, tyres, brakes and repairs are irregular but predictable in aggregate.

- **Servicing:** check the manufacturer's interval and get a quote from a good independent garage. An annual service is a reasonable planning assumption for most cars.
- **Tyres:** a set of four may last 20,000–30,000 miles depending on the car and driving. Divide the cost of a set by the expected life to get an annual figure.
- **Brakes:** pads and discs wear at different rates. Budget something each year rather than waiting for the warning light.
- **Repairs:** a repair fund is not a real bill, but it is a real cost. Set aside a monthly amount.

If the car is older or has a poor reliability record, increase the repair provision. If it is under warranty, reduce it but do not eliminate it — consumables are not usually covered.

## A worked example

Here is a complete illustrative calculation for a used petrol hatchback doing 10,000 miles a year.

| Cost | Annual | Monthly |
| --- | --- | --- |
| Fuel (45mpg, 152.5p/litre) | £1,540 | £128 |
| Insurance | £650 | £54 |
| Vehicle tax | £200 | £17 |
| Servicing | £300 | £25 |
| MOT | £55 | £5 |
| Tyres (set of four every 25,000 miles) | £180 | £15 |
| Parking | £240 | £20 |
| Breakdown cover | £60 | £5 |
| Repair fund | £480 | £40 |
| **Total** | **£3,705** | **£309** |

That is the running cost before depreciation. If the car loses £1,800 in value over the year, the true cost of ownership is about £5,505, or £459 a month.

The exact numbers do not matter as much as the method. Once you have the structure, you can update it with real quotes and see which costs are worth attacking.

## Step five: compare like with like

When comparing two cars, use the same mileage and the same assumptions for both. A car with better fuel economy but a higher insurance group may not be cheaper overall. A cheap car with expensive tyres and frequent servicing can cost more than a slightly dearer one.

Our [comparison tool](/tools/compare) shows specification differences, and the [running cost calculator](/tools/running-cost-calculator) applies your own figures. Neither replaces a quote, but they make the trade-offs visible.

## Common mistakes

- **Using the official fuel economy figure.** It is a test result, not a prediction. Use your own average or a realistic estimate.
- **Forgetting the MOT and servicing.** They are annual costs, not surprises.
- **Ignoring tyres.** Four tyres can cost several hundred pounds; spread over their life, they are a real annual cost.
- **Assuming insurance will fall automatically.** It may not. Shop around at renewal.
- **Leaving out depreciation.** It is the largest cost for many newer cars.
- **Forgetting parking and permits.** In cities, these can rival insurance.

## Make the number useful

An annual running cost is useful for three decisions: whether you can afford a car, which car to buy, and whether to keep the one you have. Convert it to a monthly figure and compare it with your disposable income. If the monthly cost is uncomfortable, the car is not affordable, even if the purchase price was.

Our [ownership budget planner](/tools/ownership-budget-planner) turns these inputs into a full annual budget. The [fuel cost calculator](/tools/fuel-cost-calculator) handles the journey-level maths, and the [EV charging calculator](/tools/ev-charging-calculator) covers electric running costs.

A calculation you repeat once a year is worth more than a vague sense that the car is expensive. It gives you a number to plan around, and a basis for deciding when to change the car.`,
  related: ["true-cost-of-owning-a-car", "understanding-vehicle-depreciation", "car-servicing-and-mot-guide"],
  sources: [
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "Figures are illustrative planning examples, not quotations. Fuel prices, insurance, tax and repair costs vary. Official economy figures are test results and may not reflect real-world driving.",
};

export default article;
