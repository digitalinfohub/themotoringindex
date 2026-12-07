import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "home-charging-guide",
  title: "Home charging guide: chargers, costs and installation",
  standfirst:
    "A driveway, a chargepoint and the right tariff can turn electric ownership into the cheapest way to run a car. Without them, it is a different proposition.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/home-charging.jpg",
  imageAlt: "A wall-mounted home EV charger on a driveway",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-10-21",
  readingMinutes: 10,
  tags: ["home charging", "charging", "electric", "installation", "tariffs"],
  takeaways: [
    "Most homes charge at 7kW, which adds a useful amount of range overnight.",
    "The car's on-board charger, not the wallbox, sets the maximum AC charging speed.",
    "Use a qualified installer and check the current grant rules on GOV.UK.",
    "An off-peak tariff can cut the cost of a charge dramatically, but watch the standing charge.",
  ],
  body: `Home charging is the reason electric cars work for so many people. You park, plug in, and wake up to a full battery without visiting a forecourt. It is also the cheapest common way to charge, provided your electricity tariff is sensible and your installation is safe.

This guide covers the practical decisions: whether you can charge at home, what hardware to choose, what installation involves and how to keep costs down. It does not replace a survey by a qualified electrician.

## Do you have off-street parking?

A dedicated chargepoint needs a safe route for a cable and a power supply. A driveway or garage is ideal. A shared car park may be possible with permission from the freeholder or management company. A terraced street with no driveway is harder: a cable across the pavement is a trip hazard and generally not acceptable, and some councils are trialling alternative solutions such as lamppost charging.

If you cannot charge at home, read our [public charging guide](/guides/public-charging-guide) before buying. The car may still be right for you, but the economics and the routine will be different.

## Charger types and speeds

The common home chargepoint is a 7kW AC wallbox. It adds roughly 30 miles of range per hour for a car that achieves 3.5 miles per kWh, though the actual figure depends on the car, the temperature and the state of charge.

| Connection | Typical power | Range added per hour* | Notes |
| --- | --- | --- | --- |
| Three-pin socket | About 2.3kW | About 8 miles | Slow; best as an emergency backup |
| Dedicated 7kW wallbox | 7kW | About 22–25 miles | The standard home solution |
| 11kW wallbox | 11kW | About 35–38 miles | Requires three-phase supply and a compatible car |
| 22kW wallbox | 22kW | Varies | Rarely useful at home; few cars accept it on AC |

*Illustrative, assuming 3.5 miles/kWh. Your car's efficiency and the charging losses will change the result.

The wallbox does not decide the speed on its own. The car's on-board charger has a maximum AC rate, and many cars are limited to 7kW or 11kW. Buying a faster wallbox than the car can accept is a waste of money.

## Installation

A home chargepoint should be installed by a qualified electrician who is competent with EV charging equipment. The installer will assess your consumer unit, earthing arrangements and cable route, and may need to notify your distribution network operator.

Practical points to discuss before work starts:

- **Cable route and location.** Mount the chargepoint where the cable reaches the car without strain and does not cross a footpath.
- **Load management.** If your home's supply is limited, a dynamic load-management device can reduce charging power when other appliances are on.
- **Earthing.** Some properties need an earth rod; the installer should explain the option chosen.
- **Weather protection.** Choose a unit rated for outdoor use and check the warranty.
- **Cable storage.** A holster or hook keeps the cable off the ground and out of the way.

If you rent, or live in a flat with a shared car park, get written permission before installing anything. Landlords may be able to claim support for chargepoint installation; check the current rules rather than relying on older guidance.

## Grants and paperwork

Government support for home chargepoints has changed several times. Before budgeting, check the current eligibility rules on GOV.UK and ask your installer which schemes they can administer. Do not assume a grant is available because it was mentioned in an article or by a salesperson.

Keep the installation certificate and the warranty documents. If you sell the house, the chargepoint may add appeal, but its paperwork should be transferable.

## Choosing a tariff

Home charging is only cheap if the electricity is cheap. A standard variable tariff is the simplest option, but an EV-specific tariff with a cheap overnight window can cut the cost of a charge substantially.

Look at the whole bill, not just the headline rate. Some EV tariffs have higher daytime rates or standing charges, which can offset the overnight saving if you use a lot of electricity during the day. If you have solar panels or a home battery, a tariff that rewards charging when generation is high may suit you better.

Our [EV charging cost calculator](/tools/ev-charging-calculator) lets you compare a home rate with a public rate and see the difference in annual cost. Use your own tariff, not an average.

## Charging routine

Most drivers do not need to charge every night. A common approach is to plug in when the battery falls below a comfortable level and charge to 80% for everyday use, keeping the last 20% for longer journeys. Some cars recommend a different routine; follow the manufacturer's guidance.

Avoid leaving the car at 100% for days at a time, particularly in hot weather. If you have a long journey planned, charge to 100% shortly before departure rather than a week in advance.

Preconditioning the cabin while plugged in uses mains power rather than battery energy and makes winter driving more efficient. It is one of the small habits that makes electric ownership more pleasant.

## Safety and practicalities

Use the cable supplied or one designed for the current involved. Do not use domestic extension leads for regular charging. Check the plug and socket for heat after a charge, and stop using anything that shows scorching or damage.

Keep the charge port clean and dry, and check that the flap closes properly. In freezing conditions, a stuck flap or cable can be frustrating; a silicone spray on the seal can help, but follow the manufacturer's advice.

If you have off-street parking and a reasonable electricity tariff, home charging is usually the cheapest way to run a car. The installation cost is a one-off, and the saving per mile compared with petrol can be substantial over several years.

If you cannot charge at home, do not buy an EV on the assumption that public charging will be cheap. It can work, particularly for low-mileage drivers, but it requires more planning and usually costs more. Our [EV ownership costs](/guides/ev-ownership-costs) guide sets out the full picture.`,
  related: ["ev-charging-costs-explained", "public-charging-guide", "ev-ownership-costs"],
  sources: [
    {
      label: "GOV.UK — electric vehicle chargepoint grants",
      url: "https://www.gov.uk/guidance/electric-vehicle-chargepoint-grants",
    },
    {
      label: "Ofgem — energy price cap unit rates",
      url: "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges",
    },
  ],
  disclaimer:
    "Installation must be carried out by a qualified professional. Costs, grants and tariffs change; check current details before committing.",
};

export default article;
