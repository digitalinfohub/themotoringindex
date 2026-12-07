import type { Review } from "@/lib/content/types";

const review: Review = {
  slug: "mg4-ev-review",
  vehicleId: "mg4-ev",
  title: "MG4 EV review: the value benchmark for electric hatchbacks",
  standfirst:
    "Rear-wheel drive, a usable real-world range and a price that undercuts most electric rivals. The MG4 is not the most polished EV, but it may be the most sensible.",
  image: "/img/home-charging.jpg",
  imageAlt: "Illustrative photograph of an electric hatchback charging at home",
  author: "reviews-desk",
  publishedAt: "2026-11-28",
  basis: "Research-based",
  scores: {
    design: 7,
    interior: 6,
    comfort: 7,
    driving: 8,
    performance: 8,
    technology: 6,
    practicality: 7,
    safety: 8,
    runningCosts: 9,
    value: 9,
  },
  overall: 7.5,
  pros: [
    "Strong value against mainstream electric hatchbacks",
    "Rear-wheel drive and honest handling",
    "Useful real-world range from the larger battery",
    "Seven-year warranty and competitive running costs",
  ],
  cons: [
    "Cabin materials feel a class below the best rivals",
    "Infotainment is slow and occasionally confusing",
    "Firm low-speed ride on larger wheels",
    "Resale values are less predictable than established badges",
  ],
  verdict:
    "The MG4 is the electric hatchback we would point a value-focused buyer towards first. It is quick, efficient and genuinely good to drive, and the price advantage is large enough to forgive the ordinary cabin and the occasionally frustrating software. Buyers who prioritise polish should look at a Golf or a Corsa Electric; buyers who care about the cost of getting into a capable EV should start here.",
  bestFor: [
    "First-time EV buyers",
    "Drivers with home charging",
    "Value-focused private buyers",
    "Suburban and mixed-use driving",
  ],
  body: `The MG4 arrived as a statement of intent: a Chinese-owned brand, an electric hatchback, and a price that made established rivals look expensive. It has since become one of the UK's more visible electric cars, and the formula remains straightforward — rear-wheel drive, a usable battery and a long warranty at a price that undercuts most of the class.

This is a research-based assessment. It draws on manufacturer-published specifications, independent range testing, owner reports and published safety information. We have not physically road tested this vehicle, and we do not claim to have done so.

## Exterior design

The MG4 is more distinctive than its price suggests. The nose is low, the roofline slopes towards a split rear spoiler, and the surfacing is busier than a Volkswagen ID.3's. It is not beautiful in the way a Mini Electric is charming, but it has presence, and it avoids the anonymous pod look that some EVs adopt.

The low nose and rear-wheel-drive layout give it proportions that read as a hatchback rather than a small crossover. That is refreshing in a market that increasingly pushes buyers towards taller cars. The 17-inch wheels on the entry car look proportionate; larger wheels fill the arches better but cost ride comfort.

## Interior quality and comfort

This is where the MG4 shows its price. The dashboard design is clean and the main controls are easy to find, but the plastics are hard and the overall finish is a step behind a Golf or a Corsa Electric. The seats are supportive on shorter journeys, though taller drivers may want more under-thigh support.

The driving position is reasonably low, which suits the car's character, and visibility is good apart from a thick rear pillar. Road noise is noticeable at motorway speed, and the ride on larger wheels is firm around town. On the 17-inch wheels, it settles down considerably.

## Driving experience and performance

The MG4's rear-wheel-drive layout is the headline. With 170hp in the entry car, it accelerates cleanly and puts its power down well, even on a damp road. The steering is light rather than talkative, but the car feels balanced and willing, and it is more entertaining than most electric family hatchbacks.

The larger battery brings more power and a usefully quicker 0–62mph time, but the smaller car is arguably the sweeter balance. Regenerative braking can be adjusted, and one-pedal driving is available. The ride and refinement trade-off is the main caveat: this is a car that is happier on a flowing road than over broken urban surfaces.

## Technology

The infotainment system is the weakest part of the package. The screen is large enough and the graphics are acceptable, but responses can be slow, and some functions are buried in menus that would be better as physical controls. Wireless smartphone mirroring is included, which mitigates the issue for many drivers.

Driver assistance is comprehensive for the price, with adaptive cruise, lane keeping and automatic emergency braking available across the range. The systems are not the most polished in the market, but they work. A heat pump is worth specifying if you plan to keep the car through several winters.

## Practicality

The MG4 is a five-door hatchback with a 363-litre boot, which is useful rather than class-leading. The rear seats fold to create a reasonably flat load area, and there is storage under the boot floor for cables. Rear passenger space is adequate for two adults, tighter for three.

It is not the family car a Tucson or a Kodiaq is, but it comfortably covers the school run, the weekly shop and a holiday with careful packing. The lack of a front boot is a minor inconvenience rather than a deal-breaker.

## Safety

The MG4 has achieved a five-star Euro NCAP rating, with adult and child occupant protection scores that compare well in the class. Standard equipment includes automatic emergency braking, lane departure warning and a speed-limit assistant. As with every car, the specific test result depends on the model year and specification, so check the version you are buying.

## Running costs

This is the MG4's strongest card. With home charging on a standard domestic tariff, energy costs can be a fraction of a petrol hatchback's. Public rapid charging narrows the advantage considerably, and drivers who rely on it should do the sums before committing.

Servicing requirements are simpler than for a combustion car, and the seven-year warranty (80,000 miles) provides useful reassurance. Tyre wear can be higher than expected on a rear-wheel-drive EV, and insurance groups vary by trim. Our [running cost calculator](/tools/running-cost-calculator) lets you model the whole picture.

## Verdict

The MG4 is not the most refined electric hatchback on sale, and its software would not survive a comparison with the best. But it is quick, efficient, practical enough and — crucially — affordable in a way that few electric cars are. For a buyer moving to electric for the first time, it is an excellent place to start.

Compare it carefully with the [Corsa Electric](/tools/compare) and the [BYD Dolphin](/tools/car-finder) before deciding. If you want more polish and a quieter cabin, the extra spend may be worthwhile. If you want the lowest-cost route into a capable EV, the MG4 is hard to argue with.`,
  related: ["kia-ev6-review", "tesla-model-3-review", "volkswagen-golf-review"],
  sources: [
    {
      label: "Euro NCAP — MG4 safety rating",
      url: "https://www.euroncap.com/en/results/mg/mg4/",
    },
    {
      label: "MG Motor UK — MG4 specifications",
      url: "https://www.mg.co.uk/new-cars/mg4-ev",
    },
  ],
};

export default review;
