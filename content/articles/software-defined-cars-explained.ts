import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "software-defined-cars-explained",
  title: "Software-defined cars: what over-the-air updates really mean for owners",
  standfirst:
    "Modern cars are increasingly computers on wheels, updated remotely and sold with features that can be switched on later. That brings real benefits — and some new questions about what you actually own.",
  category: "car-technology",
  section: "news",
  image: "/img/cabin.jpg",
  imageAlt: "A modern car cabin with a large infotainment display and minimal physical controls",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-11-06",
  readingMinutes: 9,
  tags: ["software", "over-the-air", "subscriptions", "technology", "ownership"],
  takeaways: [
    "Over-the-air updates can fix faults and add features without a dealer visit.",
    "Subscription features and end-of-support policies affect what the car is worth to you.",
    "Ask what is included, what is temporary and what happens if connectivity ends.",
    "Repairability and data access are becoming as important as mechanical reliability.",
  ],
  body: `A new car today contains dozens of electronic control units, millions of lines of code and a permanent connection to the internet. The manufacturer can change how it behaves after you have bought it. That is what people mean by a software-defined car.

The shift is not just technical. It changes what you are buying, how it is maintained and what happens when the maker stops supporting it. None of that is inherently bad, but it deserves more attention than it usually gets on a forecourt.

## What an over-the-air update actually does

An over-the-air (OTA) update delivers new software to the car over a mobile or Wi-Fi connection. In the best cases, it fixes a bug, improves energy management, updates maps or adds a feature that was promised at launch. It saves a dealer visit and can make a car better after you have bought it.

In the worst cases, it changes something you liked, introduces a new dependency on a paid service, or takes hours to install when you need the car. Most updates are somewhere in between: useful, mildly disruptive and largely invisible.

The important distinction is between updates that improve the car you bought and updates that unlock features the hardware could always do. The first is maintenance. The second is a commercial model, and it should be priced and explained as such.

## The subscription question

Heated seats, enhanced driver assistance, remote climate control and higher-performance modes have all been offered on subscription by various manufacturers. The hardware is fitted; the software decides whether it works.

There is nothing wrong with paying for a service that costs the maker money to provide, such as live traffic data or a connectivity plan. The discomfort arises when a feature that feels like part of the car — a physical button, a heated seat, a safety system — is withheld behind a recurring payment.

Before buying, ask three questions:

- Which features are included for the life of the car?
- Which are free for a trial period and then chargeable?
- What happens to those features if I sell the car, or if the subscription lapses?

Get the answers in the contract, not just from the salesperson. The resale value of a used car with an expired subscription can be lower than expected, particularly if the next owner cannot easily activate the feature.

## Screens, buttons and safety

The move to large touchscreens has divided opinion. Screens allow layouts to change and reduce dashboard clutter, but they can also make simple tasks — adjusting the heater, turning on the hazard lights — harder to do without looking away from the road.

Regulators and safety bodies have started to pay attention to the balance between touch controls and physical switches. The best interiors use a screen for navigation and media, and keep the essentials on dedicated controls. When you test drive, try changing the temperature and the radio volume while moving. If it takes two menus, that is a real usability cost.

Voice control is improving, but it is not a substitute for a well-designed button. Nor is it reliable in a noisy cabin or with passengers talking.

## What happens when support ends

A car's software needs security updates and map data long after the warranty expires. Some manufacturers have committed to a defined period of support; others are vaguer. The connected features you rely on — remote locking, charging schedules, traffic information — depend on servers that the manufacturer pays for.

An unsupported car is not necessarily unsafe, but it may lose functionality. Before buying, ask how long software and connected services will be supported, and whether essential functions work without a data connection. A car that cannot pre-condition its battery or unlock remotely without a subscription is a different proposition from one that can.

This is also a repairability issue. Independent garages need access to diagnostic information and parts to keep cars on the road. Right-to-repair rules are evolving, and the practical outcome varies by brand.

## Security is part of ownership

A connected car is a computer with a large battery and four wheels. Software updates can close security holes, which is an argument for keeping the car connected and updated. But the same connectivity creates risks if the manufacturer's systems are compromised.

In practice, the biggest everyday risk is not a remote hijack. It is data: location history, driving behaviour, contacts and voice recordings. Our guide to [connected car data](/news/connected-car-data-explained) explains what is typically collected and how to reduce it.

## What it means for buyers

Software is now part of the specification, alongside engine size and boot volume. Treat it that way.

Ask for the software support policy in writing. Check whether the features you care about are standard, subscription-based or paid upgrades. Try the infotainment and driver assistance systems on the test drive rather than accepting a demonstration. And consider how the car will age: a model with a clear update record and a long support commitment is likely to be a better used buy than one whose maker has moved on.

Our [reviews](/reviews) increasingly cover software, over-the-air updates and subscription models alongside the hardware. It is not a niche concern anymore — it is central to what the car is like to own.

> A car that can be improved after you buy it is a good thing. A car whose best features can be switched off is a different proposition. The difference should be clear before you sign.`,
  related: [
    "connected-car-data-explained",
    "driver-assistance-systems-guide",
    "used-ev-prices-what-buyers-should-know",
  ],
};

export default article;
