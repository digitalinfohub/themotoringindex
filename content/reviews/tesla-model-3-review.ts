import type { Review } from "@/lib/content/types";

const review: Review = {
  slug: "tesla-model-3-review",
  vehicleId: "tesla-model-3",
  title: "Tesla Model 3 review: efficiency, speed and a screen",
  standfirst:
    "The Model 3 remains the most efficient electric saloon most buyers can afford, with startling acceleration and access to Tesla's charging network. Its cabin and controls are a matter of taste.",
  image: "/img/hero.jpg",
  imageAlt: "Illustrative photograph of an electric saloon on a coastal road",
  author: "reviews-desk",
  publishedAt: "2026-11-02",
  basis: "Research-based",
  scores: {
    design: 7,
    interior: 6,
    comfort: 7,
    driving: 8,
    performance: 9,
    technology: 8,
    practicality: 7,
    safety: 9,
    runningCosts: 9,
    value: 7,
  },
  overall: 7.7,
  pros: [
    "Exceptional efficiency and a long real-world range",
    "Very rapid acceleration even in the standard car",
    "Access to Tesla's fast, reliable Supercharger network",
    "Strong safety package and a five-star Euro NCAP result",
  ],
  cons: [
    "Almost all controls live on the central touchscreen",
    "Ride is firm and road noise is noticeable",
    "Cabin materials do not match premium rivals",
    "Build quality and service experience vary",
  ],
  verdict:
    "The Model 3 is the electric car that made long-range ownership normal. Its efficiency is class-leading, its performance is genuine sports-car quick and the Supercharger network removes most of the anxiety from long journeys. The trade-offs are a sparse cabin, a firm ride and a control layout that demands patience. If you can charge at home and want the lowest cost per mile in a fast saloon, it is hard to beat. If you want a quiet, tactile premium cabin, a [BMW 3 Series](/reviews/bmw-3-series-review) will suit you better; use our [EV charging calculator](/tools/ev-charging-calculator) to compare home and public charging costs.",
  bestFor: [
    "High-mileage drivers with home charging",
    "Tech-focused buyers",
    "Company car drivers",
    "Long-distance electric travel",
  ],
  body: `## Overview

The Model 3 is the car that moved electric motoring from the margins to the mainstream. It offered a genuine 300-mile range, rapid acceleration and a charging network that worked, at a price that undercut the established premium saloons. The current car refines that formula rather than reinventing it.

This is a research-based assessment, using manufacturer specifications, independent efficiency testing, published safety data and owner evidence. We have not physically road tested the vehicle.

## Exterior design

The Model 3's shape is smooth and aerodynamic, with a closed nose, flush door handles and a glass roof that flows into the rear screen. It is recognisably a Tesla and still looks modern, even though the basic design has been around for years. The lack of a traditional grille makes it look clean rather than aggressive.

The saloon body is more practical than its sloping roofline suggests, and the car is smaller than a Model Y in a way that makes it easier to park in British towns. The paint finish and panel alignment have improved over the years, but they still are not quite at the level of a German premium saloon.

## Interior quality and comfort

The cabin is deliberately minimal: one large central screen, a plain dashboard and very few physical controls. The materials are soft-touch in the main areas, but the design can feel austere rather than luxurious, and some of the trim does not wear as well as the price suggests.

The seats are comfortable and supportive, with good adjustment, and the glass roof gives the cabin an airy feel. The ride is firm, and road noise on coarse surfaces is more noticeable than in a 3 Series. Rear passengers get decent legroom but limited headroom because of the roofline. The front boot adds useful storage for charging cables.

## Driving experience and performance

With 283hp and rear-wheel drive, the Model 3 takes 6.1 seconds to reach 62mph — a figure that would have been supercar territory not long ago. The acceleration is immediate and effortless, and the low centre of gravity gives the car a planted feel through corners.

The steering is quick but short on feedback, and the firm suspension means the car is happier on smooth roads than broken ones. One-pedal driving is intuitive once you adapt, and the regenerative braking is strong. The lack of a driver display means you rely on the central screen for speed, which takes time to get used to.

## Technology

The technology is both the Model 3's appeal and its biggest point of contention. The central screen is large, sharp and responsive, and it controls almost everything, from the mirrors to the wipers. The software is regularly updated and the navigation integrates charging stops well.

That said, moving basic functions into a touchscreen increases the time you spend looking away from the road. There is no instrument cluster ahead of the driver and no head-up display. The driver assistance systems are capable but require supervision, and Tesla's naming of them can create unrealistic expectations. Buyers should treat them as assistance, not autonomy.

## Practicality

The Model 3 is a four-door, five-seat saloon with a 594-litre boot figure that includes useful underfloor storage, plus an additional front boot for cables. The rear seats fold in a 60/40 split, and the load area is well shaped. Five adults can travel, though the middle rear seat is narrow and headroom is tight.

Storage in the cabin is good, with a large central console and door bins. The car is not as versatile as a hatchback or an SUV, and the saloon boot opening limits bulky items. For a couple or a small family, it is practical enough; for a growing family, a Model Y or a Tucson may be more suitable.

## Safety

The Model 3 has achieved a five-star Euro NCAP rating, with strong scores for adult occupant protection and safety assistance. Standard equipment includes automatic emergency braking, lane keeping and blind-spot monitoring, with the hardware for more advanced assistance fitted across the range.

The car's low centre of gravity and strong structure contribute to its safety, but the touchscreen controls are a real ergonomic concern. Using a screen to adjust wipers or mirrors while driving is more distracting than a physical control. Buyers should learn the voice commands and steering-wheel shortcuts.

## Running costs

Efficiency is the Model 3's headline. The database figure of 4.6 miles per kWh is among the best in the class, and 318 miles of official range translates into useful real-world distance. Home charging on a standard tariff is cheap; Supercharging is convenient but more expensive per mile.

Servicing requirements are minimal compared with a combustion car, though tyres wear quickly if you use the performance. Insurance can be expensive because of repair costs and the car's performance. The four-year, 50,000-mile warranty is shorter than some rivals'. Our [EV charging calculator](/tools/ev-charging-calculator) shows the difference between home and public charging.

## Verdict

The Model 3 is a brilliant electric car with a divisive interior. Its efficiency, performance and charging network make it a genuinely compelling long-distance EV, and the running costs can be very low for a driver who charges at home.

The alternatives are strong: a [Kia EV6](/reviews/kia-ev6-review) is more comfortable and better finished, while a [BMW 3 Series](/reviews/bmw-3-series-review) is more engaging and more conventional. The Model 3's advantage is the combination of range, speed and charging. Compare the three in our [car comparison tool](/tools/compare) before deciding whether the minimal cabin suits you.`,
  related: ["kia-ev6-review", "bmw-3-series-review", "mg4-ev-review"],
  sources: [
    {
      label: "RAC — Tesla Model 3 review",
      url: "https://www.rac.co.uk/drive/car-reviews/tesla/model-3/",
    },
    {
      label: "Euro NCAP — latest safety ratings",
      url: "https://www.euroncap.com/en/ratings-rewards/latest-safety-ratings/",
    },
  ],
};

export default review;
