import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "ev-battery-health-guide",
  title: "EV battery health: what state of health means and how to check it",
  standfirst:
    "Battery condition is the most important number in used electric car ownership. Here is what affects it, what the warranty really covers and how to get evidence.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/cabin.jpg",
  imageAlt: "A modern car cabin with a large central display",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-11-10",
  readingMinutes: 9,
  tags: ["battery", "electric", "used cars", "ownership", "warranty"],
  takeaways: [
    "State of health is usable capacity as a percentage of the original, not the range shown on the dash.",
    "Degradation is normal and gradual; the rate depends on climate, charging habits and use.",
    "Most battery warranties run for around eight years or 100,000 miles with a capacity threshold.",
    "Ask for a diagnostic report before buying and keep the car within its charging guidance.",
  ],
  body: `Every electric car battery loses some capacity over time. That is normal, and it is not the same as a failure. The useful question is how much capacity has been lost, whether the loss is consistent with the car's age and mileage, and what protection you have if it gets worse.

This guide explains the terms, the factors that affect battery life and the practical checks you can ask for. It is general guidance, not a warranty opinion for a specific car.

## What state of health actually means

State of health, or SoH, compares the battery's current usable capacity with its capacity when new. If a battery was originally 64kWh and now holds 58kWh, its SoH is about 91%.

The range estimate on the dashboard is not a measure of SoH. It is calculated from recent driving, temperature and the battery's current charge. A car that has been driven gently in warm weather may show a flattering range even if its battery has lost capacity.

Manufacturers measure SoH in different ways, and a dealer report may use a different test procedure from an independent specialist. If you are buying, ask which method was used and whether the figure is based on a full charge and discharge or a shorter diagnostic.

## What affects degradation

Battery chemistry is affected by time, temperature and how the battery is used. The main factors are:

- **Age.** Capacity falls gradually even if the car is barely used.
- **Heat.** High ambient temperatures and repeated hot charging accelerate degradation. A car kept in a cool garage is likely to fare better than one parked in direct sun.
- **High states of charge.** Leaving a battery at 100% for long periods puts stress on the cells. Charging to 80% for everyday use is gentler.
- **Deep discharge.** Routinely running the battery to near zero is not ideal.
- **Fast charging.** Frequent DC rapid charging can add stress, although the effect is smaller than early EV owners feared, and battery management systems protect the cells.
- **Cycles.** More miles mean more charge cycles, but a high-mileage car that was charged gently can be healthier than a low-mileage car that sat at 100% for months.

There is no single degradation percentage you should expect at a given mileage. Manufacturer data, climate and charging behaviour all vary. Treat any specific figure you see online as an example, not a guarantee.

## What the warranty covers

Most manufacturers offer a battery warranty of around eight years or 100,000 miles, with cover if capacity falls below a threshold — commonly around 70% of the original. The details vary by brand and model year:

- Some warranties transfer to subsequent owners; others require the car to have been serviced within the network.
- Some cover only a defined capacity loss; others cover failure or malfunction.
- Rapid charging, track use or accidental damage may be excluded.
- The warranty may start from first registration, not from the model year.

Get the terms in writing for the specific car. A verbal assurance from a salesperson is not a warranty.

## How to check a used car

The most reliable evidence is a diagnostic battery health report from a franchised dealer or a reputable independent EV specialist. Some manufacturers expose SoH in their connected app; others do not. A generic OBD-II reader may not give a manufacturer-specific SoH figure, so do not assume a cheap scanner will settle the question.

A practical checklist for a used EV:

1. Ask for a written SoH report and check the date and method.
2. Confirm the battery warranty start date and whether it transfers.
3. Check for any battery repairs or replacements, with documentation.
4. Test the car on both AC and DC charging.
5. Compare the indicated range at a known state of charge with the official figure, allowing for temperature.
6. Look for warning lights or messages relating to the high-voltage system.
7. Ask whether the car has been subject to a battery-related recall.

Our [used EV buying guide](/guides/what-to-check-before-buying-used-ev) covers the surrounding checks, including finance and history.

## Caring for the battery you own

The habits that protect a battery are simple and do not require special equipment:

- Keep the state of charge in a comfortable middle range for everyday use.
- Charge to 100% shortly before a long journey, not days in advance.
- Avoid leaving the car at very low charge for long periods.
- In hot weather, park in the shade where possible.
- Use the car's preconditioning while plugged in to warm or cool the cabin.
- Follow the manufacturer's servicing schedule, including any battery coolant checks.

If your car allows it, set a charge limit for daily use. Many do; some require a menu change. The manual is the authority.

## When to worry

A battery that loses a few percent of capacity over several years is behaving normally. Be more cautious if:

- The SoH is far below what you would expect for the age and mileage.
- The car has repeated high-voltage faults or charging failures.
- The battery has been repaired or replaced without documentation.
- The warranty has expired and the replacement cost would be significant relative to the car's value.

A battery replacement can be expensive, but it is also increasingly possible to repair individual modules rather than replace the whole pack. Ask a specialist before writing off a car with a battery fault.

## The bottom line

Battery health is the electric equivalent of a service history: it is evidence of how the car has been treated, and it should be verified rather than assumed. A used EV with a documented, healthy battery and a transferable warranty is a sound purchase. One with an unknown battery and no cover is a gamble, however good the paintwork looks.`,
  related: ["what-to-check-before-buying-used-ev", "ev-ownership-costs", "home-charging-guide"],
  sources: [
    {
      label: "GOV.UK — check if a vehicle is taxed and has an MOT",
      url: "https://www.gov.uk/check-vehicle-tax",
    },
  ],
  disclaimer:
    "Battery warranties and diagnostic methods vary by manufacturer. This is general guidance, not a warranty opinion or a vehicle inspection.",
};

export default article;
