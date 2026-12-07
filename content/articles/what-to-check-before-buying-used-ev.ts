import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "what-to-check-before-buying-used-ev",
  title: "What to check before buying a used electric car",
  standfirst:
    "A used EV can be exceptional value, but the battery, the charging hardware and the software matter more than the paintwork. Here is how to check each one before you commit.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/ev-charging.jpg",
  imageAlt: "An electric car connected to a public charging point at night",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-09-25",
  readingMinutes: 10,
  tags: ["used cars", "electric", "battery", "buying advice", "charging"],
  takeaways: [
    "Ask for a battery state-of-health report, not just a range estimate.",
    "Check that the manufacturer's battery warranty transfers to you and what it actually covers.",
    "Confirm which charging cables come with the car and that the on-board charger works on AC and DC.",
    "Treat software updates, recalls and the finance settlement as part of the purchase, not an afterthought.",
  ],
  body: `Buying any used car is an exercise in reducing uncertainty. With an electric car, the usual checks still apply — history, condition, paperwork — but three additional questions decide whether the car is good value or an expensive lesson: how healthy is the battery, what charging hardware is included, and what software does the car need?

This guide does not replace a professional inspection or the manufacturer's data for the car.

## Start with the battery, not the mileage

Mileage tells you less about an EV than it does about a petrol car. A high-mileage electric car that was charged gently and kept in a mild climate can be in better shape than a low-mileage example that spent years at 100% charge in the sun.

State of health, usually written as SoH, is the battery's current usable capacity as a percentage of its original capacity. A car advertised with a 64kWh battery that now holds 58kWh has an SoH of roughly 91%. The range shown on the dashboard is an estimate based on recent driving, not a measurement of battery health.

Ask the seller for a battery health report from a franchised dealer or a reputable independent specialist. Some manufacturers expose this in their app or through a dealer diagnostic; others require a workshop visit. If a private seller cannot provide one, factor the cost of an inspection into your offer.

Beware of adverts that quote a range figure as proof of battery condition; range estimates reflect recent driving and weather.

## Understand the warranty — and whether it transfers

Most manufacturers offer a battery warranty of around eight years or 100,000 miles, with a retained-capacity threshold typically around 70%. The exact terms vary, and the details matter:

- Does the warranty transfer to a second owner? Many do, but some require the car to have been serviced within the network.
- Is the threshold based on state of health or on a failure? A battery that holds 71% may not qualify for a claim even though its range has fallen noticeably.
- Are there exclusions for rapid charging, track use or accidental damage?
- Has the car already had a battery replacement or repair? Ask for documentation.

Check the warranty start date, not the model year. A car registered in late 2022 may have less cover left than you assume.

## Charging hardware and cables

A used EV should come with the cables it was supplied with. Typically that means a Type 2 mode 3 cable for public AC charging and, depending on the car, a home charging cable or a three-pin emergency cable. Replacement cables are not trivial to buy, and a missing cable is a negotiating point.

Confirm the car's on-board charger rating. Many older EVs accept 7kW on AC, some accept 11kW, and a few are limited to lower rates. That matters if you plan to use lamppost or destination chargers. On the DC side, check the maximum rapid charging rate and the connector: CCS is now the UK standard for rapid charging, while older cars may use CHAdeMO, which is less well supported on new networks.

If a home chargepoint was installed under a previous owner's deal, establish whether it belongs to the car, the house or a subscription.

## Software, recalls and subscriptions

Modern cars are computers with wheels, and used EVs can be several software versions behind. Ask the dealer to confirm the car has received its outstanding recalls and software updates before handover. Some updates improve charging speed, range management or driver assistance; some are safety recalls.

Check whether features you expect are subscription-based. Remote climate control, live traffic, advanced navigation and some driver assistance functions may require a paid plan after an initial period. The previous owner's subscription will not transfer.

Also check the infotainment and mapping data. An out-of-date map is annoying; an unsupported system in a five-year-old car can be a long-term irritation.

## History, finance and the usual checks

An EV is still a used car. Run a vehicle history check for outstanding finance, write-offs, theft markers and mileage discrepancies. Electric cars can be written off for battery damage that is not obvious from the bodywork, so a category marker deserves particular scrutiny.

Look for charging-related damage: scuffed bumpers around the charge port, a loose or damaged flap, and evidence of water ingress around the connector. Check the tyres for uneven wear — electric cars are heavy and can chew through front tyres if the alignment is out.

Our [40-point inspection checklist](/tools/inspection-checklist) covers the physical checks. Use it alongside a professional EV inspection if you are spending a significant sum.

## Do a range test that reflects your driving

A short test drive on a warm afternoon will not tell you much about efficiency. If possible, start with a known state of charge, drive a route that includes a mix of town and motorway speeds, and compare the indicated consumption with the car's official figure. 

Check that the car charges on both AC and DC before you buy. A faulty on-board charger can be expensive, and it is not always obvious from a forecourt test.

## The checks that matter most

| Check | Why it matters | What to ask for |
| --- | --- | --- |
| Battery state of health | The single biggest value factor | Dealer diagnostic report |
| Battery warranty terms | Cover may not transfer or may exclude wear | Written confirmation of start date and terms |
| Cables and connectors | Replacement costs and usability | Both AC and DC cables present |
| Software and recalls | Safety and functionality | Evidence of outstanding work completed |
| Charging test | Confirms AC and DC operation | Demonstration before payment |
| History check | Finance, write-off and theft | Independent report |

Walk away if the seller cannot or will not provide a battery health report, if the battery warranty has already expired and the car is near the end of its useful life, or if the price assumes a battery condition that nobody can evidence. A cheap used EV with an unknown battery is not a bargain; it is a gamble.

If the numbers stack up, a used electric car can be one of the most economical ways to run a car in the UK. Our [EV charging cost calculator](/tools/ev-charging-calculator) will help you check the running costs, and our guide to [battery health](/guides/ev-battery-health-guide) explains what the report actually means.`,
  related: ["ev-battery-health-guide", "buying-an-electric-car", "ev-ownership-costs"],
  sources: [
    {
      label: "GOV.UK — check if a vehicle is taxed and has an MOT",
      url: "https://www.gov.uk/check-vehicle-tax",
    },
    {
      label: "GOV.UK — vehicle tax rates 2026/27",
      url: "https://www.gov.uk/vehicle-tax-rate-tables",
    },
  ],
  disclaimer:
    "This is general buying guidance, not a vehicle inspection or a warranty opinion. Always obtain an independent report for the specific car.",
};

export default article;
