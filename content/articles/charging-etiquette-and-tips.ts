import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "charging-etiquette-and-tips",
  title: "Public charging etiquette: the unwritten rules that make it work",
  standfirst:
    "Shared chargers are only useful if everyone uses them considerately. A practical guide to queues, idle fees, cables and winter charging.",
  category: "electric-vehicles",
  section: "guides",
  image: "/img/ev-charging.jpg",
  imageAlt: "An electric car charging at a public charging point",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-12-06",
  readingMinutes: 7,
  tags: ["public charging", "charging", "etiquette", "winter", "electric"],
  takeaways: [
    "Move your car when charging finishes; idle fees are increasingly common.",
    "On a rapid charger, charge to what you need rather than to 100%.",
    "Do not unplug a car that is still charging, even if it looks finished.",
    "Report faults — a charger that nobody reports stays broken.",
  ],
  body: `Public charging is a shared resource, and the experience depends as much on behaviour as on hardware. Most of the etiquette is obvious once you have used a charger a few times, but a few conventions are worth spelling out.

This is not a rulebook imposed by any network. Network terms and site rules vary, and they take precedence. It is a practical guide to being a good charging neighbour.

## Move when you are finished

The most common frustration is a car occupying a charger after it has finished. Rapid chargers are scarce, and an idle electric car blocks a driver who needs to continue a journey.

Many networks now apply idle fees after a grace period. The fee is usually designed to encourage movement, and it can add up quickly. Set a reminder on your phone when you plug in, particularly at a motorway services where demand is high.

If you are using a slower destination charger while you shop or eat, that is different: the charger is doing its job while you are parked. Even then, check whether the site has a time limit or a parking charge.

## Charge to what you need

On a rapid charger, charging from 80% to 100% is slow and ties up the equipment. Unless you genuinely need the extra range, stop at 80% and continue your journey. The car will charge faster at the next stop from a lower state of charge.

At a busy site, a good rule is to take what you need for the next leg plus a margin, rather than filling the battery because you can.

## Do not unplug another car

It is tempting to unplug a car that appears to have finished, but you cannot always tell whether a charge is complete or paused. Unplugging can interrupt a session, trigger a security alarm or invalidate the other driver's payment. Wait, use another charger or ask the site staff.

If a car has clearly finished and the network's terms allow sharing, follow the instructions on the charger. Do not force a connector or press release buttons that are not yours to press.

## At the charger

### Cables, bays and accessibility

- Do not trail cables across pedestrian routes or block access.
- Leave accessible bays for drivers who need them, even if the charger is free.
- Coil your cable neatly and store it rather than leaving it on the ground.
- Do not use a charger's cable on another car unless the network explicitly allows it.
- Report damaged connectors or cables rather than forcing them to fit.

### Queue with patience

At busy hubs, an informal queue usually forms. Ask who is waiting and take your turn. Do not park in a charging bay while you wait; it prevents someone else from using the charger when it becomes free.

If the site has a queue management system or an app-based check-in, use it.

## Winter charging tips

Cold weather affects both range and charging speed. A cold battery accepts less power, so a car that charges quickly in summer may be slower in January.

- Preheat the cabin while plugged in, using mains power rather than the battery.
- Use the car's battery preconditioning before a rapid charge if it has the feature.
- Allow extra time and plan an additional stop on long journeys.
- Keep the charge port clean and free of ice; do not force a frozen flap.
- Expect higher consumption from heating, lights and wet roads.

## Make charging easier for yourself

Keep the apps for the networks you use, and check live status before driving to a charger. Carry your own Type 2 cable, and know which connector your car uses for DC rapid charging.

If you rely on public charging, a little route planning makes a big difference. Identify backup chargers, avoid arriving with a very low battery where possible, and use destination charging overnight when you can.

## Report faults

A charger that is out of service stays out of service if nobody reports it. Use the network's app, helpline or QR code, and give the site name and charger number. This is not just a complaint; it helps the next driver.

If a charger fails mid-session, note the time and take a photo of the screen. Most networks will refund a failed session if you can show what happened.

Public charging works best when drivers treat it as shared infrastructure rather than a personal parking space. Move when you are done, take only what you need, leave the equipment tidy and report problems. Those habits cost nothing and make the network work better for everyone.

For the mechanics of finding and paying for a charge, read our [public charging guide](/guides/public-charging-guide). For the cost side, see [EV charging costs explained](/guides/ev-charging-costs-explained).`,
  related: ["public-charging-guide", "home-charging-guide", "ev-charging-costs-explained"],
  sources: [
    {
      label: "GOV.UK — electric vehicle charging guidance",
      url: "https://www.gov.uk/guidance/electric-vehicle-charging",
    },
  ],
  disclaimer:
    "Network terms, fees and site rules vary. Follow the instructions at the charger and the operator's published terms.",
};

export default article;
