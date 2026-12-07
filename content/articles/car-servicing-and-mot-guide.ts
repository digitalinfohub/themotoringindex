import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "car-servicing-and-mot-guide",
  title: "Car servicing and MOT: a practical guide",
  standfirst:
    "Servicing and the MOT are different checks with different purposes. Knowing what each covers helps you avoid unnecessary bills and catch problems early.",
  category: "ownership",
  section: "guides",
  image: "/img/workshop.jpg",
  imageAlt: "Illustrative photograph of a car raised on a lift in a garage",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-09-30",
  readingMinutes: 9,
  tags: ["servicing", "MOT", "maintenance", "ownership costs"],
  takeaways: [
    "An MOT tests roadworthiness at a point in time; a service maintains the car and replaces wear items.",
    "A pass with advisories is still a pass, but advisories predict future costs and should be investigated.",
    "The maximum MOT fee for a car is £54.85, but repairs are extra.",
    "A full service history supports resale value and helps you spot problems early.",
  ],
  body: `Servicing and the MOT are often spoken about as if they were the same thing. They are not. The MOT is a legal minimum safety and environmental check carried out once a year from the car's third birthday in Great Britain (the fourth birthday in Northern Ireland). A service is maintenance: replacing fluids, filters and wear items according to the manufacturer's schedule.

Understanding the difference helps you plan costs, question unnecessary work and keep a car in good condition.

## What the MOT covers

The MOT tests items including:

- Brakes, including efficiency and balance.
- Steering and suspension.
- Tyres, wheels and wheel bearings.
- Lights, indicators and reflectors.
- Seat belts and restraint systems.
- Bodywork and structure, including corrosion in prescribed areas.
- Exhaust emissions and exhaust system condition.
- Windscreen, wipers and washer fluid.
- Mirrors, doors and bonnet catches.
- Fuel and brake lines.

It does not assess the engine's general health, the clutch, the gearbox or the condition of the service items. A car can pass an MOT and still need a major service or repair.

The maximum fee for a car MOT is £54.85, though garages can charge less. Repairs needed to pass are charged separately.

## What a service covers

A service follows the manufacturer's schedule and typically includes:

- Engine oil and oil filter.
- Air filter, pollen filter and fuel filter at specified intervals.
- Brake fluid and coolant at specified intervals.
- Spark plugs or glow plugs at specified intervals.
- Inspection of brakes, suspension, tyres, belts and hoses.
- A diagnostic check for stored fault codes.
- Reset of the service indicator.

There are different levels of service. An interim or minor service usually covers oil and a basic inspection. A major service adds filters, fluids and more detailed checks. The correct schedule is in the owner's manual or the manufacturer's service book, not on a generic sticker.

## Service intervals and the "long-life" trap

Many modern cars have variable service intervals, sometimes up to two years or a high mileage. These are based on the manufacturer's assumptions and the car's usage, not necessarily on your driving.

If you do a lot of short urban journeys, the oil degrades faster than a long-life schedule assumes. Many independent mechanics recommend an annual oil change for cars used mainly for short trips, even if the manufacturer allows longer. It is cheaper than premature engine wear.

Check the service book for what has actually been done, not just what the dashboard says. A missing stamp is a negotiating point when buying and a resale problem when selling.

## Advisories explained

An MOT pass can include advisories: items that are not yet failures but are wearing or deteriorated. Common examples include:

- Tyres worn close to the legal limit.
- Brake pads or discs wearing thin.
- Slight corrosion on prescribed areas.
- A leaking shock absorber.
- A damaged windscreen in a minor zone.

Advisories matter. They are a prediction of future costs and a record of the car's condition. A long list of advisories on a used car is a reason to budget for repairs or walk away.

You can check a car's MOT history, including advisories, on GOV.UK before you buy. Do this for any used car. It is free and often reveals more than the seller's description.

## When to service relative to the MOT

There is no rule that the service and MOT must happen together, but combining them can be convenient. If you do, ask the garage to carry out the service and the MOT separately and itemise the bill. A combined invoice can hide what was maintenance and what was required for the test.

Do not let a garage carry out repairs for the MOT without authorisation. You are entitled to be told what has failed and to approve the work, and you can take the car elsewhere for repairs.

## Choosing a garage

- **Franchised dealer:** genuine parts, manufacturer-trained technicians, higher labour rates. Good for warranty work and complex diagnostics.
- **Independent specialist:** often knows the model well, lower labour rates, can source original or quality aftermarket parts.
- **General garage:** convenient and often cheapest, but check its experience with your model and its warranty on work.

Ask for a written quote, confirm whether it includes VAT, and check the garage's reputation. A good independent is often better value than a dealer for routine servicing, particularly on older cars.

## What things cost

Routine servicing costs vary widely by model and location. A small petrol hatchback's annual service may be a few hundred pounds; a premium car with synthetic oil and complex electronics can be considerably more. Tyres, brakes and major items are separate.

The important planning point is not the exact figure but the principle: divide the expected annual servicing and repair cost by twelve and set it aside. The [ownership budget planner](/tools/ownership-budget-planner) includes a line for this.

## Keeping records

Keep every invoice, note the mileage at each service, and retain MOT certificates. A complete history:

- Helps you spot recurring problems.
- Supports a higher sale price.
- Provides evidence if a warranty claim is disputed.
- Makes it easier to plan upcoming work.

A simple folder or a digital scan is enough. When you sell, a well-organised history is a genuine advantage.

## Common mistakes

- **Skipping servicing because the car "feels fine".** Wear is often invisible until it is expensive.
- **Assuming an MOT pass means the car is reliable.** It is a snapshot of safety and emissions.
- **Ignoring advisories.** They are cheap warnings.
- **Using the cheapest oil or parts.** Specifications matter, especially on modern engines.
- **Letting a garage replace parts without a diagnosis.** Ask what the fault is and how it was identified.
- **Missing the service interval because the dashboard was not reset.** Keep your own record.

## A simple annual routine

1. Check the MOT due date and book the test in good time.
2. Book the service according to the manufacturer's schedule or your usage.
3. Ask for a written quote and authorise work in stages.
4. Keep the invoices and note the mileage.
5. Address advisories before they become failures.
6. Review the car's total annual costs once a year.

A car that is serviced on time and repaired properly is usually cheaper to run than one that is neglected and repaired in a hurry. The MOT is a legal minimum; servicing is how you protect the asset.`,
  sources: [
    {
      label: "GOV.UK — MOT tests and maximum fees",
      url: "https://www.gov.uk/getting-an-mot/mot-test-fees",
    },
    {
      label: "GOV.UK — check MOT history",
      url: "https://www.gov.uk/check-mot-history",
    },
  ],
  disclaimer:
    "General guidance, not a substitute for the manufacturer's service schedule or a qualified inspection. Costs are illustrative and vary by vehicle, location and garage.",
};

export default article;
