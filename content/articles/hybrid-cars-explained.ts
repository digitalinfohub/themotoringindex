import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "hybrid-cars-explained",
  title: "Hybrid cars explained: mild, full and plug-in",
  standfirst:
    "The word hybrid covers three quite different technologies. Knowing which one you are buying is the difference between a sensible saving and an expensive misunderstanding.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/city.jpg",
  imageAlt: "A hybrid hatchback in traffic on a British high street",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-09-30",
  readingMinutes: 9,
  tags: ["hybrid", "plug-in hybrid", "buying advice", "electric", "running costs"],
  takeaways: [
    "A mild hybrid cannot drive on electricity alone; it assists the engine.",
    "A full hybrid recovers energy and can move at low speed on electric power, but is not plugged in.",
    "A plug-in hybrid needs regular charging to justify its extra cost and weight.",
    "Hybrids are at their best in town and at their least impressive on a steady motorway cruise.",
  ],
  body: `Hybrids are often presented as a stepping stone to electric cars, but the label covers a wide range of systems. Some deliver a genuine improvement in urban fuel economy. Some exist mainly to reduce a manufacturer's fleet emissions. Others are electric cars for the first 30 miles and petrol cars thereafter.

This guide explains the three main types, who each one suits and what to check before buying.

## Mild hybrid: assistance, not electric drive

A mild hybrid (sometimes badged MHEV) uses a small battery and an electric motor-generator to assist the engine. It cannot drive the car on electricity alone for any meaningful distance. The system typically helps with smooth restarting, fills in torque at low revs and recovers a little energy under braking.

The fuel saving is real but modest, and it is greatest in stop-start traffic. A mild hybrid is best understood as a more efficient petrol car rather than an electric one. It needs no plug and adds little complexity for the driver.

## Full hybrid: the self-charging compromise

A full hybrid (HEV) has a larger battery and a more powerful electric motor. It cannot be plugged in; the battery is charged by the engine and by regenerative braking. At low speed, the car can move on electricity alone for short distances, which is why full hybrids are so effective in town.

Toyota's system is the best-known example, and it has been refined over many years. Other manufacturers use different architectures, including systems that can drive the wheels through a conventional gearbox. The principle is the same: recover energy that would otherwise be lost, then use it to reduce fuel consumption.

A full hybrid is at its best in urban and suburban driving. On a motorway cruise, the engine does most of the work and the advantage shrinks. It is still a sensible choice for a driver without off-street parking who wants lower running costs without the commitment of charging.

## Plug-in hybrid: electric for the school run

A plug-in hybrid (PHEV) has a much larger battery and can be charged from the mains. It typically offers 30–50 miles of electric-only range, enough for many commutes and local trips. Once the battery is depleted, it behaves like a hybrid, using petrol and recovering energy.

The catch is obvious: a PHEV only delivers its advantage if it is charged regularly. Driven without plugging in, it carries the weight and cost of a battery it rarely uses, and fuel consumption can be worse than a conventional petrol car. For company car drivers, the tax treatment has historically made PHEVs attractive, but that is not a reason to buy one for private use without a charging plan.

## Which type suits whom?

| Type | Plug needed? | Electric-only range | Best for | Watch out for |
| --- | --- | --- | --- | --- |
| Mild hybrid | No | None | Small petrol cars, urban use | Modest savings; not a true EV mode |
| Full hybrid | No | Short distances at low speed | Drivers without home charging, town-heavy use | Less advantage on motorways |
| Plug-in hybrid | Yes | Typically 30–50 miles | Short commutes with reliable charging | Heavy and inefficient if never charged |

If you can charge at home and your daily mileage is within a PHEV's electric range, it can be a very cheap car to run. If you cannot charge, a full hybrid is usually the better buy. If you do mostly motorway miles, a efficient petrol or diesel may be simpler and cheaper.

## What hybrids are not

A hybrid is not an electric car. It still burns fuel, still needs servicing as a combustion car and still has emissions. It is not a loophole for avoiding charging infrastructure, and it is not automatically cleaner than a small petrol car over its whole life.

Nor is a hybrid necessarily more reliable. The additional complexity is generally well proven, particularly in the case of established full-hybrid systems, but repair costs for hybrid-specific components can be higher than for a conventional car. Check the warranty and the cost of replacement parts before buying an older example.

## Buying a used hybrid

The battery is the main wear item. Most hybrid batteries last many years, but capacity and performance decline with age. Ask for a battery health check, particularly on a car over eight years old, and check whether the manufacturer's hybrid warranty is still valid.

Look for evidence of regular servicing and check that any recalls have been completed. A hybrid that has been used for lots of short journeys may have a less healthy battery than one that has covered higher motorway mileage, so do not assume low mileage is always better.

## The right question

Instead of asking "is a hybrid good?", ask "which hybrid suits my driving?". If most of your mileage is urban and you cannot charge at home, a full hybrid is a strong choice. If you can charge and your daily trips are short, a plug-in hybrid may save you money. If you want the simplest, cheapest motoring and do not care about electrification, a small petrol car may still be the answer.

Our guide to [petrol vs hybrid vs electric](/guides/petrol-vs-hybrid-vs-electric) sets out the wider decision, and our [running cost calculator](/tools/running-cost-calculator) lets you compare the costs with your own mileage.`,
  related: ["petrol-vs-hybrid-vs-electric", "ev-ownership-costs", "best-electric-cars-everyday-driving"],
  sources: [
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "Fuel savings depend on the specific car, driving style and journey mix. This is general guidance, not a recommendation of any particular model.",
};

export default article;
