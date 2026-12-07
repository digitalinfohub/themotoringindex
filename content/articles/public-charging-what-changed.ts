import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "public-charging-what-changed",
  title: "Public charging has grown up — in some places",
  standfirst:
    "There are more chargers, faster cars and better payment options than a few years ago. Reliability, queueing and inconsistent pricing still make public charging the weakest link in electric ownership.",
  category: "electric-vehicles",
  section: "news",
  image: "/img/ev-charging.jpg",
  imageAlt: "An electric car charging at a public charging point after dark",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-12-02",
  readingMinutes: 8,
  tags: ["charging", "electric", "infrastructure", "running costs", "EV"],
  takeaways: [
    "Rapid charging hubs have improved, but reliability and payment fragmentation remain issues.",
    "Charging speed depends on the car, the charger, the battery temperature and the state of charge.",
    "Public charging usually costs far more per kWh than charging at home.",
    "Plan long journeys with a backup charger and an account already set up.",
  ],
  body: `Public charging is the part of electric car ownership that generates the most complaint. It is also the part that has changed most. There are more rapid chargers, more locations with several bays, and more cars that can accept a high charging rate. Payment has improved, if not yet simplified.

The result is a network that is materially better than it was, and still inconsistent enough to require planning. For a buyer deciding whether an EV fits, that inconsistency is the thing to understand.

## What has improved

The biggest change is the growth of multi-bay rapid hubs. Instead of a single charger in a supermarket corner, many service areas and retail parks now offer several high-power units, often under a canopy with lighting. That makes a long journey easier to plan and reduces the chance that one broken unit ruins the trip.

Contactless payment has spread, reducing the need to download an app for every network. Roaming agreements mean some apps and cards work across multiple providers. Plug and Charge, where the car authenticates itself, is appearing on newer models, although coverage is far from universal.

Cars have improved too. More models accept high DC power, and better thermal management means they can hold a higher rate for longer. A car with a flat charging curve can still be slow even on a powerful charger, which is why independent charging tests matter more than the headline maximum.

## What still frustrates drivers

Reliability is the persistent complaint. A charger can be offline, occupied, derated or incompatible with a particular car. Apps do not always reflect reality. A site shown as available may have a queue, a broken connector or a payment terminal that refuses a card.

Pricing is inconsistent. Some networks charge per kWh, some add a connection fee, some charge per minute after a grace period, and some offer subscriptions that lower the rate. The cost of a rapid charge can vary substantially between providers and locations, and it is rarely displayed as clearly as a petrol price.

Then there are the physical details: heavy cables, short reach, awkward bay layouts, poor lighting and chargers positioned so that a car with a rear charging port has to reverse into an awkward space. Accessibility for disabled drivers remains inconsistent.

> A public charger is not just a plug. It is a payment system, a parking space, a cable and a maintenance contract. All four have to work.

## Understand the speed tiers

Public charging is usually described by power output, but the categories matter:

- **Slow AC (up to about 7kW):** useful for long stays, such as a hotel or workplace. A full charge takes many hours.
- **Fast AC (11–22kW):** destination charging at retail or leisure sites. Still measured in hours, not minutes.
- **Rapid DC (around 50kW):** adds a useful amount in half an hour or so, depending on the car.
- **Ultra-rapid DC (150kW and above):** the fastest option, but only if the car can accept the power and the battery is at the right temperature and state of charge.

Charging from 10% to 80% is usually much quicker than 80% to 100%. On a long journey, two shorter stops can be faster than one long one. Preconditioning the battery, where the car supports it, can make a significant difference in cold weather.

## The cost gap

Home charging on a domestic tariff is usually the cheapest way to run an EV. The Ofgem price cap for October to December 2026 puts the average electricity unit rate at 26.32p per kWh, though your own tariff will differ. Public rapid charging typically costs several times that per kWh, and the gap is wide enough to change the economics of ownership.

If you cannot charge at home, do the sums before buying. Our [EV charging calculator](/tools/ev-charging-calculator) lets you compare home and public rates with your own mileage. A car that is cheap to run on a driveway tariff can be merely competitive when it relies on public rapid charging.

## How to plan a long journey

Start with the car's real-world range, not the official figure. Motorway speeds and cold weather reduce it. Use a route planner that includes charging stops, then check the reliability of the specific site you intend to use.

Have a backup. If a hub is full or offline, you want a second option within range. Keep a RFID card or two in the car in case an app fails, and set up accounts before you travel rather than at the charger.

Charge on arrival at a destination if you can, even on a slow charger. It reduces the need for a rapid stop later. And do not plan to arrive at a charger with a very low state of charge unless you have a backup.

## What it means for buyers

Public charging is good enough for most long journeys, but it is not yet a seamless utility. If you can charge at home, an EV is easy to recommend on cost and convenience. If you cannot, choose a car with a long real-world range, a strong charging curve and access to a network that covers your regular routes.

Check the charging speed, not just the battery size. A larger battery with a slow charging curve can be less convenient on a long trip than a smaller one that charges quickly. Our [EV Centre](/electric-vehicles) and [reviews](/reviews) compare both.

The network will keep improving. Buy for the charging you can rely on today, not the one promised for next year.`,
  related: [
    "used-ev-prices-what-buyers-should-know",
    "petrol-vs-hybrid-vs-electric",
    "what-to-check-before-buying-used-ev",
  ],
  sources: [
    {
      label: "Ofgem — energy price cap unit rates, October to December 2026",
      url: "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges",
    },
  ],
  disclaimer:
    "Charging prices, availability and speeds vary by network, location, vehicle and conditions. Check the specific charger and tariff before relying on it.",
};

export default article;
