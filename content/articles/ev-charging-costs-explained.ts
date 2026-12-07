import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "ev-charging-costs-explained",
  title: "EV charging costs explained: home, public and rapid",
  standfirst:
    "Electricity is cheaper than petrol per mile — usually. The price depends on where you charge, how you pay and how much energy is lost along the way.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/ev-charging.jpg",
  imageAlt: "Close view of an electric car charging at a public point",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-10-14",
  readingMinutes: 9,
  tags: ["charging", "running costs", "electric", "home charging", "public charging"],
  takeaways: [
    "Home charging is usually the cheapest way to run an EV, but only if you have off-street parking.",
    "Public rapid charging is priced for convenience and can approach or exceed petrol costs per mile.",
    "Charging losses mean you pay for more electricity than the battery stores.",
    "Price per kWh is the number to compare, not price per minute or a headline 'free' offer.",
  ],
  body: `The running cost of an electric car is not a single number. It is a range that depends on where you charge, when you charge and what tariff you are on. A driver with a driveway and a cheap overnight rate can pay a fraction of the cost of petrol. A driver relying on motorway rapid chargers can pay more per mile than a efficient diesel.

This guide explains the arithmetic, so you can put your own numbers into our [EV charging calculator](/tools/ev-charging-calculator) rather than relying on someone else's average.

## The three prices that matter

Most EV charging falls into one of three buckets:

1. **Home charging.** You pay your domestic electricity rate per kilowatt-hour (kWh). The Ofgem price cap average unit rate for October to December 2026 was 26.32p/kWh in England, Scotland and Wales, but your actual tariff may be lower or higher. Off-peak tariffs can be significantly cheaper at night.
2. **Public AC charging.** Slower chargers at car parks, hotels and streets. Pricing varies widely: some are free to use, some charge per kWh, and some charge per hour or per session.
3. **Public DC rapid charging.** Faster chargers on motorways and at hubs. These are priced for speed and convenience, and the rate per kWh is usually much higher than domestic electricity.

The important comparison is the cost per mile, which is the price per kWh divided by the car's efficiency in miles per kWh. A car doing 3.5 miles/kWh at 26.32p/kWh costs about 7.5p per mile in energy. At 79p/kWh — an illustrative rapid-charging rate, not a quote for any particular network — the same car costs about 22.6p per mile. A petrol car doing 50mpg at 152.5p/litre costs about 13.9p per mile.

## kWh versus minutes

Some public chargers price by time rather than energy. That can be reasonable on a slow charger where the car will sit for hours, but it is poor value on a rapid charger if your car charges slowly. Always check the pricing structure before you plug in, and see whether there is a session fee, an idle fee or a minimum charge.

A "free" charger is not necessarily free if it requires a paid parking session or a hotel stay. Factor the whole cost, not just the electricity.

## A worked example

Take a car with a 60kWh battery, charged from 10% to 80%. That is 70% of 60kWh, or 42kWh delivered to the battery. With charging losses of around 10% on AC, the meter may supply roughly 46.7kWh.

| Scenario | Rate | Energy supplied | Cost |
| --- | --- | --- | --- |
| Home, price cap average | 26.32p/kWh | 46.7kWh | About £12.29 |
| Home, cheaper overnight tariff | 10p/kWh (illustrative) | 46.7kWh | About £4.67 |
| Public AC | 45p/kWh (illustrative) | 46.7kWh | About £21.02 |
| Public rapid | 79p/kWh (illustrative) | 46.7kWh | About £36.89 |

The numbers are illustrative, not a survey of the market. They show the scale of the difference: the same charge can cost eight times more depending on where it happens. The calculation is deliberately simple; real tariffs include standing charges, connection fees and sometimes VAT treatment that differs between domestic and public charging.

## Why charging losses matter

No charging session is perfectly efficient. Energy is lost as heat in the cable, the charger and the car's on-board electronics. AC charging typically loses more than DC charging because the car's on-board charger converts alternating current to direct current. Losses also increase in cold weather, and they are higher when the battery is very cold or very full.

For budgeting, assume a loss in the region of 10% for home charging and a smaller loss for DC rapid charging. That is a rule of thumb, not a guarantee for your car.

## What it costs over a year

Annual cost is the cost per mile multiplied by your annual mileage. A driver doing 8,000 miles at 3.5 miles/kWh and charging mostly at home on 26.32p/kWh would spend roughly £600 a year on electricity. The same mileage on public rapid charging at 79p/kWh would be roughly £1,806.

Compare that with petrol: 8,000 miles at 50mpg and 152.5p/litre is about £1,109. The electric car is much cheaper with home charging and more expensive with rapid charging alone. A hybrid, meanwhile, sits somewhere between the two depending on how it is driven.

This is why "are EVs cheaper to run?" has no single answer. The car is only half the equation.

## Reducing the cost

The biggest lever is home charging. If you have off-street parking, a dedicated chargepoint and a tariff with a cheap overnight window will usually beat any public option. Charging little and often, rather than running the battery to empty, also makes it easier to use cheap windows.

On longer journeys, plan charging around the cheapest convenient stops rather than the fastest. A 50kW charger at a supermarket may be cheaper than a 150kW charger at a motorway services, and the time difference may not matter if you are stopping for lunch.

Avoid charging to 100% on a rapid charger unless you need the range. It is slower, more expensive per minute on time-based tariffs, and not necessary for most journeys.

## Use your own numbers

Our [EV charging calculator](/tools/ev-charging-calculator) lets you enter battery size, efficiency, electricity price and the charging window, and it shows the estimated cost with losses included. The [running cost calculator](/tools/running-cost-calculator) puts charging alongside insurance, tax, servicing and tyres so you can see the whole picture.

Both are estimates, and both are editable. The point is not to find a definitive answer but to see how sensitive the answer is to your own circumstances.`,
  related: ["home-charging-guide", "public-charging-guide", "ev-ownership-costs"],
  sources: [
    {
      label: "Ofgem — energy price cap unit rates and standing charges",
      url: "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges",
    },
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "All prices are illustrative and editable. Energy tariffs, charging network prices and vehicle efficiency vary. This is general information, not financial advice.",
};

export default article;
