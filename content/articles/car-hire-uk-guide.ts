import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "car-hire-uk-guide",
  title: "Car hire in the UK: how it works, what it costs and what to check",
  standfirst:
    "Hiring a car should be simple, but the headline price rarely tells the whole story. This is how to compare rentals on the things that actually matter.",
  category: "ownership",
  section: "guides",
  image: "/img/city.jpg",
  imageAlt: "A compact car waiting in traffic on a British high street",
  imageCredit: "Illustrative photography",
  author: "editorial-desk",
  publishedAt: "2026-11-08",
  readingMinutes: 9,
  tags: ["car rental", "car hire", "insurance", "UK travel"],
  takeaways: [
    "Compare the total cost, including insurance, deposit, mileage and fuel, not the daily rate.",
    "Check the excess and what it does not cover before you rely on the included insurance.",
    "Most hire companies require a full licence held for at least a year and a minimum age, often with a young-driver surcharge.",
    "Inspect and photograph the car before you drive away, and keep the paperwork.",
  ],
  body: `Car hire occupies an odd place in the market. The product is simple — a car for a period of time — but the pricing is fragmented across base rates, insurance products, deposits, mileage allowances and fuel policies. Two quotes that look similar can differ substantially once you need the car for a week and plan to drive 600 miles.

This guide explains the moving parts and how to compare them without being upsold into something you do not need.

## The main types of hire

- **Short-term hire:** a few days to a couple of weeks. The most common leisure and business rental, usually booked online or at an airport desk.
- **Long-term rental:** a month or more, often used by businesses or people between cars. It can be more flexible than leasing but usually costs more per month.
- **Weekend hire:** a Friday-to-Monday booking, often with a lower rate but a minimum period. Popular for moving house, visiting family or a short break.
- **Airport hire:** convenient but often carries a premium and a busy collection desk. Off-airport locations can be cheaper.
- **Business rental:** accounts with negotiated rates, often including additional drivers and delivery.
- **Electric vehicle hire:** increasingly common; check charging arrangements, range and whether a charging cable is included.

The category you book matters as much as the company. "Compact" or "economy" can mean different sizes and specifications between suppliers. If boot space or automatic transmission is essential, check the specific vehicle or contact the branch rather than assuming.

## What the price includes

A quoted daily rate may include:
- the vehicle and unlimited or limited mileage;
- basic insurance (often with a large excess);
- breakdown cover;
- vehicle tax.

It may not include:
- an additional driver;
- a young-driver surcharge;
- airport or city-centre fees;
- a fuel or charging policy charge;
- a damage excess reduction product;
- child seats, roof bars or GPS;
- a cleaning fee for excessive dirt or pet hair.

Ask for the total price for your dates, including all mandatory charges, before you book. Then ask what happens if you return the car late, damaged or with a different fuel level.

## Age and licence requirements

Requirements vary by company and vehicle, but in the UK you will generally need:
- a full driving licence held for at least one year (some companies ask for longer);
- to be at least 21 (some companies require 23 or 25, especially for larger vehicles);
- additional identification and proof of address.

Drivers under 25 usually pay a young-driver surcharge. Drivers with points, a foreign licence or a recent ban may face restrictions. Declare everything accurately: an undeclared endorsement found at collection can invalidate the booking or the insurance.

## Insurance and the excess

The car will come with a legal minimum of third-party cover and usually a collision damage waiver. The waiver is not insurance in the everyday sense; it limits your liability to an excess if the car is damaged.

The excess can be substantial. You will usually be offered an excess-reduction product at the desk, sometimes at a daily rate that adds up quickly over a week. It may be cheaper to arrange standalone excess insurance in advance, or to check whether your own motor policy or credit card provides cover. Read the exclusions: tyres, glass, the roof, the underside and misfuelling are commonly excluded.

Our guide to [rental insurance](/guides/rental-insurance-explained) goes into more detail.

## The deposit

A deposit is usually taken as a pre-authorisation on a credit card at collection. The amount is held against the excess and any extras. It is not normally charged unless there is damage or a missing fuel charge.

Debit cards are accepted by some companies but not all, and some require a credit card in the main driver's name. Check before you travel. A large hold can affect your available credit while the rental is active.

## Mileage, fuel and charging

Mileage terms vary:
- unlimited mileage;
- a generous cap included, with a per-mile charge beyond it;
- a low cap with an expensive excess.

Fuel policies vary too. The common options are full-to-full (collect full, return full), full-to-empty (pre-purchased fuel) and same-to-same. Full-to-full is usually the fairest if you can find a filling station near the return point.

For electric hire cars, check the state of charge at collection, the expected charge at return, whether a cable is supplied and how charging costs are handled. Returning an EV with a low battery can attract a fee.

## At the desk

Allow time for collection. You will need your licence, identification, a payment card and the booking reference. The agent may offer an upgrade, additional insurance or extras. You can decline.

Before signing, check:
- the vehicle category and registration;
- the rental period and return time;
- the mileage allowance;
- the fuel or charge level;
- the excess and any waivers purchased;
- the deposit amount;
- the damage record.

## Inspect the car

Walk around the car with the damage sheet and photograph every panel, wheel, window and the roof. Check the interior, the boot and the spare wheel or repair kit. Note any damage not recorded and ask for it to be added.

Check the lights, tyres and warning lights before you leave. If something is wrong, report it at the desk rather than later. Keep your photographs until the deposit has been released.

## Returning the car

Refuel or recharge to the agreed level and keep the receipt. Return on time; late returns can attract a full-day charge. Ask for a return receipt or confirmation that the car has been checked in.

Photograph the car again at return, including the fuel gauge and mileage. If a damage claim arrives later, your photographs and the check-in record are your evidence.

## A simple way to compare

Use our [rental cost calculator](/tools/rental-cost-calculator) to add up the base rate, insurance, deposit, mileage, fuel and extras for each option. Compare the totals, not the headline daily rate.

The cheapest rental is not always the one with the lowest sticker price. It is the one whose total cost, terms and vehicle actually fit your trip.`,
  related: ["rental-insurance-explained", "rental-deposits-mileage-fuel-policies", "buying-vs-renting-a-car"],
  sources: [
    {
      label: "GOV.UK — Driving in Great Britain on a foreign licence",
      url: "https://www.gov.uk/driving-nongb-licence",
    },
  ],
  disclaimer:
    "Hire terms, age limits and insurance conditions vary by supplier and vehicle. Always read the rental agreement and confirm requirements with the company before booking.",
};

export default article;
