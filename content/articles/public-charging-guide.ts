import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "public-charging-guide",
  title: "Public EV charging: connectors, networks and planning a journey",
  standfirst:
    "Public charging has improved enormously, but it still rewards preparation. Here is how to find the right charger, pay for it and avoid the common frustrations.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/ev-charging.jpg",
  imageAlt: "An electric car at a public charging hub",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-11-03",
  readingMinutes: 10,
  tags: ["public charging", "charging", "electric", "road trips", "connectors"],
  takeaways: [
    "CCS is the UK rapid-charging standard; Type 2 is used for slower AC charging.",
    "Charging speed depends on the car as well as the charger, especially above 80%.",
    "Carry the right cable, check the payment method and have a backup charger in mind.",
    "Idle fees and time-based pricing can turn a cheap charge into an expensive one.",
  ],
  body: `For most electric car owners, public charging is the exception rather than the rule. It is what you use on a long journey, when you cannot charge at home, or when you need a top-up between appointments. It is also where the ownership experience can unravel if you arrive unprepared.

This guide covers the practical side: which connector you need, how fast charging actually works, how to pay and how to plan a journey without range anxiety.

## Connectors: what fits what

The UK public charging network uses two main connector types:

- **Type 2** for AC charging. This is the standard for slower public chargers, lamp-post chargers and destination chargers. Most cars have a Type 2 socket; you supply a Type 2 cable, which usually comes with the car.
- **CCS** for DC rapid charging. CCS combines the Type 2 pins with two additional DC pins. It is the standard for rapid and ultra-rapid chargers in the UK. The cable is attached to the charger.

Some older cars use CHAdeMO for rapid charging. CHAdeMO is less common on new UK infrastructure, so check support along your regular routes before buying an older EV.

Tesla uses its own connector on some markets, but in the UK its cars use CCS for public rapid charging and Type 2 for AC. Access to Tesla's network for non-Tesla cars has expanded in some locations, but it is not universal. Check before relying on it.

## Charging speeds explained

The power rating on a charger is a maximum, not a promise. The car decides how much it can accept at any moment, and the rate tapers as the battery fills. A car that accepts 150kW at 20% state of charge may accept only 50kW at 70% and much less above 80%.

| Charger type | Typical power | Typical use | Time for a useful top-up* |
| --- | --- | --- | --- |
| Slow AC | Up to 7kW | Home, car parks, streets | Several hours |
| Fast AC | 7–22kW | Destination charging | A few hours |
| Rapid DC | 50–150kW | Motorway services, hubs | 20–40 minutes |
| Ultra-rapid DC | 150–350kW | Newer hubs | 10–25 minutes |

*Illustrative. Actual time depends on the car, battery temperature, state of charge and charger.

If your car's maximum DC rate is 50kW, a 350kW charger will not charge it any faster. Paying a premium for ultra-rapid charging only makes sense if the car can use it.

## Finding and paying for a charge

There is no single app or payment system for the whole UK network. Most operators offer a mobile app, an RFID card or contactless payment, but the mix varies. Contactless is increasingly available on new rapid chargers, which makes ad-hoc charging much easier.

Practical advice:

- Download the apps for the networks you are likely to use before a long journey.
- Check whether the charger accepts contactless or requires an account.
- Keep an RFID card or two as a backup if you rely on public charging regularly.
- Check the charger's live status where the network provides it; reliability varies by site.
- Note the pricing structure before you plug in, including session fees and idle fees.

## Planning a journey

The car's built-in route planner is often the best starting point because it knows the vehicle's efficiency and can precondition the battery for fast charging. Third-party apps can add live availability and alternative sites.

Plan around your stops, not just your range. A 30-minute charge while you eat is more efficient than a 15-minute charge at a poorly located charger. On busy routes, identify an alternative charger nearby in case the first is occupied or out of service.

Allow a margin. In cold weather, range falls and charging can be slower. Headwinds, hills, roof boxes and high motorway speeds all increase consumption. A journey that is comfortable in summer may need an extra stop in January.

## Charging etiquette

Public chargers are shared infrastructure, and small behaviours make a difference:

- Move your car when charging finishes, especially at rapid chargers where idle fees may apply.
- Do not unplug another car unless the charge has finished and the operator's rules allow it.
- Report faulty chargers through the network's app or helpline.
- At busy sites, charge to the level you need rather than to 100%.
- Keep cables tidy and do not block accessible bays.

## Costs and pitfalls

Public charging is priced for convenience, and the cost per kWh is usually much higher than home electricity. Some chargers price per minute, which can be expensive if your car charges slowly. Others add a session fee or a parking charge on top.

Watch for:

- **Idle fees** after charging finishes.
- **Time-based pricing** on rapid chargers.
- **Minimum session charges** that make a small top-up poor value.
- **Parking charges** at hotels, car parks and retail sites.
- **Pre-authorisation holds** on contactless payments, which are released later.

Our [EV charging cost calculator](/tools/ev-charging-calculator) lets you model a public rate against a home rate. Use it before a long trip to see what the charging will actually add to the cost.

## When public charging is your only option

If you cannot charge at home, public charging can still work, but it changes the ownership calculation. You will spend more time charging and more money per mile. A car with a long range and fast charging capability becomes more valuable, and a small battery car becomes less convenient.

Before buying, map the chargers near your home and workplace, check their reliability and pricing, and consider whether you can charge at a destination you visit regularly — a gym, a supermarket or a workplace car park. Those habits can make public charging much less painful.

For the full cost picture, read our guide to [EV ownership costs](/guides/ev-ownership-costs). For the home alternative, see [home charging](/guides/home-charging-guide).`,
  related: ["ev-charging-costs-explained", "home-charging-guide", "charging-etiquette-and-tips"],
  sources: [
    {
      label: "GOV.UK — electric vehicle charging guidance",
      url: "https://www.gov.uk/guidance/electric-vehicle-charging",
    },
  ],
  disclaimer:
    "Charging networks, prices and connector standards change. Check the specific site and your vehicle's requirements before relying on a charger.",
};

export default article;
