import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "buying-an-electric-car",
  title: "Buying an electric car: a practical step-by-step guide",
  standfirst:
    "Buying an EV is mostly ordinary car buying with two extra questions: how will you charge it, and what will it really cost to run? Answer those first and the shortlist becomes much shorter.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/home-charging.jpg",
  imageAlt: "An electric car plugged into a home chargepoint",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-11-18",
  readingMinutes: 10,
  tags: ["electric", "buying advice", "charging", "running costs", "new cars"],
  takeaways: [
    "Work out your charging plan before you choose a car.",
    "Base range on your longest regular journey, not your annual mileage.",
    "Compare total cost of ownership, not just the monthly finance payment.",
    "Check incentives and tax rules on GOV.UK; they change and older figures are unreliable.",
  ],
  body: `An electric car is a car. It needs insurance, tyres, servicing and a parking space. The difference is that its energy comes from a plug, and that single fact changes the ownership routine more than any specification on the brochure.

This guide sets out the process for UK buyers; it is not a recommendation of any particular model or finance product.

## The buying process

### Step one: establish how you will charge

Before you look at cars, answer this honestly: where will the car spend most nights, and can you charge there?

If you have a driveway or garage, a home chargepoint is likely to be the cheapest and most convenient solution. Read our [home charging guide](/guides/home-charging-guide) for what installation involves.

If you do not have off-street parking, map the public chargers near your home, workplace and regular destinations. Check their reliability, pricing and whether they are likely to be available when you need them. Public charging can work well, but it requires more planning and usually costs more per mile.

If neither option is realistic, a full hybrid or an efficient petrol car may be the better choice. There is no shame in that; the right car is the one that fits your life.

### Step two: define the range you actually need

Range anxiety is usually a planning problem rather than a range problem. Most drivers do fewer than 40 miles a day, and a car with a real-world range of 150 miles will cover that comfortably.

The number that matters is your longest regular journey, plus a margin. If you drive 200 miles to visit family four times a year, you do not necessarily need a 350-mile car; you need a car that can charge quickly on that route and a plan for where to stop.

Consider the seasons too. Range falls in cold weather, and motorway speeds are less efficient than town speeds. A car that comfortably covers your commute in summer may need a charging stop in January. Our guide to [charging costs](/guides/ev-charging-costs-explained) explains how efficiency affects both range and cost.

### Step three: set a total-cost budget

The monthly finance payment is only one part of the cost. Add insurance, vehicle tax, servicing, tyres, charging and depreciation. For an EV, insurance can be higher than for an equivalent petrol car, and tyres can wear faster because of the extra weight and torque.

Vehicle tax is no longer automatically zero for electric cars. For 2026/27, cars registered after April 2017 pay a standard rate of £200 a year, and the expensive-car supplement of £440 applies to cars with a list price over £50,000 (the threshold is £40,000 for petrol and diesel cars). Check the current rules for the exact car and registration date.

Use our [running cost calculator](/tools/running-cost-calculator) and [car finance calculator](/tools/finance-calculator) to build the picture. Then add a contingency for the costs people forget: home charger installation, cables, a second set of wheels or winter tyres, and any subscription services the car requires.

### Step four: build a shortlist — and compare like with like

An electric hatchback, an electric SUV and a plug-in hybrid are not interchangeable. Decide on the body type and size you need first, then compare within that group.

Our [car finder](/tools/car-finder) filters by budget, body type, fuel type, seats and size. The [comparison tool](/tools/compare) puts up to three cars side by side, including range, battery size, boot space and warranty. Both are reference tools, not live stock or a price quote.

### Step five: test the things that matter

A test drive in an EV should cover more than acceleration. Check:

- **Charging.** Ask to see the car charge on AC and, if possible, DC. Confirm which cables are included.
- **Regenerative braking.** Some cars allow strong one-pedal driving; others feel more like a conventional automatic. Make sure you like the feel.
- **Visibility and controls.** Screens are not always better than buttons. Check that the climate controls and driving functions are easy to use while moving.
- **Ride comfort.** Electric cars are heavy; poor surfaces can expose a firm set-up.
- **Space.** Check the boot with your actual luggage and the rear seat with your actual passengers.
- **Software.** Test the infotainment, the route planner and any connected app. Slow software is a daily irritation.

### Step six: check the battery and warranty

For a new car, the warranty is straightforward: confirm the battery cover, its duration and any conditions. For a used car, ask for a battery state-of-health report and check whether the warranty transfers. Our guide to [used EV checks](/guides/what-to-check-before-buying-used-ev) covers this in detail.

### Step seven: understand the incentives — and do not rely on old ones

Government grants, tax treatment and company car rules change. Check GOV.UK and your energy supplier for the current position rather than relying on a figure from an old article or a salesperson. Do not choose a car solely because of a grant that may not exist by the time it is delivered.

### Step eight: get the paperwork right

Confirm the delivery date, the warranty start date, the number of keys, the charging cables and any software subscriptions included. Check the finance agreement carefully: the APR, the total amount payable, the deposit and any balloon payment. A PCP can look affordable monthly and expensive overall.

If you are buying used, run a history check and confirm the car has no outstanding finance. Electric cars can be written off for battery damage, so check the insurance category and ask for evidence of repairs.

## The questions to ask before you sign

| Question | Why it matters |
| --- | --- |
| Where will I charge, and at what price? | Determines the running cost more than the car does |
| What is my longest regular journey? | Sets the range requirement |
| What is the total monthly cost? | Finance, insurance, tax, energy, servicing |
| What does the battery warranty cover? | The most expensive component |
| Which cables and subscriptions are included? | Replacement costs add up |
| Is this car eligible for current incentives? | Rules change; verify on GOV.UK |

## The bottom line

The best electric car for you is the one that fits your parking, your journeys and your budget. Start with the charging plan, set a total-cost ceiling, then choose the car. If you do that, the shortlist usually becomes obvious — and the ownership experience is much more likely to match expectations.`,
  related: ["home-charging-guide", "what-to-check-before-buying-used-ev", "ev-ownership-costs"],
  sources: [
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
    {
      label: "GOV.UK — electric vehicle chargepoint grants",
      url: "https://www.gov.uk/guidance/electric-vehicle-chargepoint-grants",
    },
  ],
  disclaimer:
    "This is general buying guidance, not financial advice. Tax rules, grants and prices change; verify current details before committing.",
};

export default article;
