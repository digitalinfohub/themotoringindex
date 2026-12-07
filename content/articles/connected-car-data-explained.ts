import type { Article } from "@/lib/content/types";

const article: Article = {
  slug: "connected-car-data-explained",
  title: "Connected cars collect more data than most drivers realise",
  standfirst:
    "Location history, driving behaviour, phone contacts and in-car conversations can all leave the vehicle. Here is what is collected, who can see it, and how to keep more of it to yourself.",
  category: "car-technology",
  section: "news",
  image: "/img/cabin.jpg",
  imageAlt: "A modern car dashboard with a connected infotainment screen",
  imageCredit: "Illustrative photography",
  author: "technology-desk",
  publishedAt: "2026-11-14",
  readingMinutes: 8,
  tags: ["privacy", "connected cars", "data", "insurance", "technology"],
  takeaways: [
    "Modern cars generate data about location, driving style, vehicle health and phone use.",
    "Access depends on consent, contract terms and, in some cases, legal requests.",
    "Privacy settings and connected-service accounts are worth reviewing before and after purchase.",
    "Personal data can remain in a car after sale unless it is properly removed.",
  ],
  body: `A connected car is a sensor platform that happens to have seats. It knows where you went, how fast you accelerated, when you braked hard, which phone was paired, how much tyre pressure you had and what you asked the voice assistant. Some of that data stays in the car. Much of it does not.

Most drivers accept this without much thought, in the same way they accept a smartphone. But the car is a shared, long-lived and resellable object, and the data practices around it are less familiar than those of a phone. Understanding them is part of informed ownership.

## What a modern car records

The exact list varies by manufacturer and specification, but typically includes:

- **Location and journey history:** from built-in navigation, emergency calling and connected services.
- **Driving behaviour:** speed, acceleration, braking, steering inputs and seatbelt use.
- **Vehicle health:** battery state, tyre pressures, fluid levels, fault codes and service needs.
- **Infotainment and phone data:** paired devices, contacts, call logs, media and voice commands.
- **Camera and sensor data:** parking cameras, dashcam footage and driver monitoring.
- **Account data:** the profile tied to the car, including subscriptions and app usage.

Some of this is necessary for the car to work. Some improves safety or diagnostics. Some supports marketing, insurance products or paid services. The boundaries are not always obvious.

## Who can access it

The manufacturer is usually the data controller for connected services, with dealers and service partners acting on its behalf. Insurers may receive data if you sign up to a telematics policy or a usage-based product. Fleets have access to company vehicles. Emergency services can receive location data after a crash. Law enforcement can request data through legal processes.

Third-party apps add another layer. A navigation or charging app may collect location and payment data under its own privacy policy. The car manufacturer may not control that.

Under UK data protection law, you have rights over personal data, including the right to request a copy and to object to certain processing. Exercising them can be less straightforward than with a web service, but the manufacturer should provide a route. Check the privacy policy and the in-car settings rather than assuming.

## The insurance question

Telematics insurance can reduce premiums for careful drivers, particularly younger ones. It can also lead to premium increases or cancelled policies if the data suggests risky behaviour. The algorithm may not distinguish between a hard brake for a child running out and a hard brake for fun.

Before signing up, ask what data is collected, how it is used, how long it is kept and whether it can be shared with other parties. A discount today is not worth much if the data follows you to a future renewal.

Some manufacturers offer their own insurance products using vehicle data. That can simplify claims, but it also concentrates information in one place. Read the terms.

## Servicing, warranty and resale

Vehicle data can be useful for servicing. Predictive maintenance, remote diagnostics and over-the-air fixes can catch problems early. The same data can be used to assess a warranty claim, so it is worth knowing what is recorded and how long it is retained.

When you sell the car, personal data may still be stored: home addresses in the navigation history, paired phones, app accounts and voice recordings. Most manufacturers provide a factory-reset procedure; use it, and remove the car from your account. If you buy used, check that the previous owner has done the same.

This is one reason a used car's software history matters. Our guide to [software-defined cars](/news/software-defined-cars-explained) explains how updates, accounts and subscriptions carry over.

## What you can do about it

You cannot opt out of every sensor in a modern car, and some data collection is intrinsic to safety and warranty. But you can reduce the footprint:

- Review the privacy settings in the infotainment system and the companion app.
- Turn off unnecessary data sharing for marketing or product improvement where the option exists.
- Use a guest profile for passengers and valet parking.
- Avoid pairing a work phone that contains sensitive contacts.
- Request a copy of your data to see what is held.
- Wipe personal data and remove accounts before selling.

Be cautious with aftermarket devices that plug into the diagnostic port. Some are useful; others collect more than they need. Check the privacy policy and whether the device can affect the car's systems.

## What it means for buyers

Data is now part of the ownership experience, alongside fuel economy and servicing. Two cars with similar specifications can have very different privacy practices and subscription models.

Ask the dealer or seller for the privacy policy and the connected-services terms. Check whether core functions require an account, what happens when the free period ends, and how data is handled after resale. If the answers are vague, that is useful information too.

Our [privacy policy](/privacy-policy) explains how The Motoring Index handles data on this website. It does not replace the manufacturer's terms, which govern the car itself.

> A car that knows where you live, how you drive and who you call is a useful machine. It is also a database. Treat it like one.`,
  related: [
    "software-defined-cars-explained",
    "driver-assistance-systems-guide",
    "used-ev-prices-what-buyers-should-know",
  ],
};

export default article;
