export const site = {
  name: "The Motoring Index",
  shortName: "Motoring Index",
  tagline: "Cars. Reviews. Knowledge.",
  description:
    "Independent UK motoring publication: researched car reviews, practical buying and selling guides, and free tools for financing, running and renting a car.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://themotoringindex.com",
  locale: "en_GB",
  publisher: "The Motoring Index",
  founded: "2026",
  email: "editorial@themotoringindex.com",
  disclaimer:
    "The Motoring Index is an independent publication. Calculators provide illustrative estimates, not financial advice, quotations or lending decisions.",
  digitalInfohub: {
    name: "Digital Infohub",
    url: "https://digitalinfohub.net",
    description:
      "Independent digital technology and information platform covering technology, AI, software, digital tools, web development, productivity and finance.",
    credit: "Website built by Digital Infohub",
  },
} as const;

export type NavChild = { label: string; href: string; description?: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Reviews",
    href: "/reviews",
    children: [
      { label: "All reviews", href: "/reviews", description: "Every car we have assessed" },
      { label: "Manufacturer directory", href: "/reviews/manufacturers", description: "Browse by marque" },
      { label: "Review methodology", href: "/about/review-methodology", description: "How our scores work" },
    ],
  },
  {
    label: "News",
    href: "/news",
    children: [
      { label: "Latest news", href: "/news", description: "The stories shaping UK motoring" },
      { label: "Electric vehicles", href: "/news/topic/electric-vehicles", description: "EV news and charging" },
      { label: "Technology", href: "/news/topic/technology", description: "Software, screens and assistance" },
      { label: "Industry", href: "/news/topic/industry", description: "Prices, policy and the market" },
    ],
  },
  {
    label: "Buying & Selling",
    href: "/buying-selling",
    children: [
      { label: "Buying a car", href: "/buying-selling/buying-a-car", description: "From research to handover" },
      { label: "Selling a car", href: "/buying-selling/selling-a-car", description: "Price it, prepare it, sell it" },
      { label: "First car guide", href: "/buying-selling/first-car", description: "Start ownership on solid ground" },
      { label: "Vehicle valuation", href: "/buying-selling/valuation", description: "An indicative used-car guide" },
      { label: "Buying checklists", href: "/buying-selling/checklists", description: "Inspect with confidence" },
    ],
  },
  {
    label: "Tools",
    href: "/tools",
    children: [
      { label: "All tools", href: "/tools", description: "Twelve calculators and planners" },
      { label: "Car affordability", href: "/tools/affordability-calculator", description: "What monthly budget fits" },
      { label: "Car finance", href: "/tools/finance-calculator", description: "Repayments and total cost" },
      { label: "Running costs", href: "/tools/running-cost-calculator", description: "The annual cost of ownership" },
      { label: "Compare cars", href: "/tools/compare", description: "Specifications side by side" },
      { label: "Car finder", href: "/tools/car-finder", description: "Filter the UK car market" },
    ],
  },
  {
    label: "Guides",
    href: "/guides",
    children: [
      { label: "Buying advice", href: "/guides/topic/buying-advice" },
      { label: "Ownership", href: "/guides/topic/ownership" },
      { label: "Maintenance", href: "/guides/topic/maintenance" },
      { label: "Finance", href: "/guides/topic/finance" },
      { label: "Electric vehicles", href: "/guides/topic/electric-vehicles" },
      { label: "Car technology", href: "/guides/topic/car-technology" },
    ],
  },
];

export const footerColumns: { title: string; links: NavChild[] }[] = [
  {
    title: "Reviews",
    links: [
      { label: "All reviews", href: "/reviews" },
      { label: "Manufacturer directory", href: "/reviews/manufacturers" },
      { label: "Vehicle comparison", href: "/tools/compare" },
      { label: "Car finder", href: "/tools/car-finder" },
      { label: "Review methodology", href: "/about/review-methodology" },
    ],
  },
  {
    title: "Buying & Selling",
    links: [
      { label: "Buying a car", href: "/buying-selling/buying-a-car" },
      { label: "Selling a car", href: "/buying-selling/selling-a-car" },
      { label: "First car guide", href: "/buying-selling/first-car" },
      { label: "Vehicle valuation", href: "/buying-selling/valuation" },
      { label: "Buying checklists", href: "/buying-selling/checklists" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Car affordability calculator", href: "/tools/affordability-calculator" },
      { label: "Car finance calculator", href: "/tools/finance-calculator" },
      { label: "Running cost calculator", href: "/tools/running-cost-calculator" },
      { label: "EV charging calculator", href: "/tools/ev-charging-calculator" },
      { label: "Rental cost calculator", href: "/tools/rental-cost-calculator" },
      { label: "All tools", href: "/tools" },
    ],
  },
  {
    title: "Life with a car",
    links: [
      { label: "EV Centre", href: "/electric-vehicles" },
      { label: "Car Rental Centre", href: "/car-rental" },
      { label: "Car Finance & Savings", href: "/car-finance" },
      { label: "Ownership guides", href: "/guides/topic/ownership" },
      { label: "Maintenance guides", href: "/guides/topic/maintenance" },
    ],
  },
  {
    title: "The Motoring Index",
    links: [
      { label: "About us", href: "/about" },
      { label: "Editorial standards", href: "/about/editorial-standards" },
      { label: "Corrections policy", href: "/about/corrections-policy" },
      { label: "Contact", href: "/about/contact" },
      { label: "Admin: content desk", href: "/admin" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Cookie policy", href: "/cookie-policy" },
      { label: "Terms & conditions", href: "/terms" },
      { label: "Affiliate disclosure", href: "/affiliate-disclosure" },
      { label: "Sponsored content policy", href: "/sponsored-content-policy" },
      { label: "Accessibility statement", href: "/accessibility" },
    ],
  },
];

export type ToolMeta = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  href: string;
  group: "Plan" | "Own" | "Choose";
  duration: string;
};

export const tools: ToolMeta[] = [
  {
    slug: "affordability-calculator",
    name: "Car affordability calculator",
    shortName: "Affordability",
    description:
      "Work out an indicative monthly motoring budget from your income, essential spending and existing commitments.",
    href: "/tools/affordability-calculator",
    group: "Plan",
    duration: "2 min",
  },
  {
    slug: "savings-calculator",
    name: "Car savings calculator",
    shortName: "Savings",
    description:
      "See how long it takes to save for a car, what to put aside each month, and how a bigger deposit changes the picture.",
    href: "/tools/savings-calculator",
    group: "Plan",
    duration: "2 min",
  },
  {
    slug: "finance-calculator",
    name: "Car finance calculator",
    shortName: "Finance",
    description:
      "Estimate monthly repayments and the total cost of borrowing for a loan, HP or PCP-style agreement.",
    href: "/tools/finance-calculator",
    group: "Plan",
    duration: "3 min",
  },
  {
    slug: "running-cost-calculator",
    name: "Running cost calculator",
    shortName: "Running costs",
    description:
      "Add up fuel, tax, insurance, servicing and the everyday costs of owning a car in the UK.",
    href: "/tools/running-cost-calculator",
    group: "Own",
    duration: "3 min",
  },
  {
    slug: "fuel-cost-calculator",
    name: "Fuel cost calculator",
    shortName: "Fuel costs",
    description:
      "Estimate what a journey or a year of driving costs in petrol or diesel, using your own prices and economy.",
    href: "/tools/fuel-cost-calculator",
    group: "Own",
    duration: "1 min",
  },
  {
    slug: "ev-charging-calculator",
    name: "EV charging cost calculator",
    shortName: "EV charging",
    description:
      "Calculate the cost of charging an electric car at home or in public, including charging losses.",
    href: "/tools/ev-charging-calculator",
    group: "Own",
    duration: "2 min",
  },
  {
    slug: "compare",
    name: "Car comparison tool",
    shortName: "Compare cars",
    description:
      "Put two or three vehicles side by side and see where the meaningful differences really are.",
    href: "/tools/compare",
    group: "Choose",
    duration: "2 min",
  },
  {
    slug: "depreciation-calculator",
    name: "Car depreciation estimator",
    shortName: "Depreciation",
    description:
      "Understand how much value a car may lose over time, and why the first years cost the most.",
    href: "/tools/depreciation-calculator",
    group: "Plan",
    duration: "2 min",
  },
  {
    slug: "rental-cost-calculator",
    name: "Car rental cost calculator",
    shortName: "Rental costs",
    description:
      "Build up the real cost of a hire car: base rate, insurance, deposit, mileage, fuel and extras.",
    href: "/tools/rental-cost-calculator",
    group: "Choose",
    duration: "3 min",
  },
  {
    slug: "inspection-checklist",
    name: "Vehicle inspection checklist",
    shortName: "Inspection checklist",
    description:
      "A 40-point used-car inspection you can use on a forecourt, in a driveway or at a private viewing.",
    href: "/tools/inspection-checklist",
    group: "Choose",
    duration: "15 min",
  },
  {
    slug: "selling-checklist",
    name: "Car selling checklist",
    shortName: "Selling checklist",
    description:
      "Everything to prepare, photograph, document and check before you advertise or part-exchange a car.",
    href: "/tools/selling-checklist",
    group: "Own",
    duration: "10 min",
  },
  {
    slug: "ownership-budget-planner",
    name: "Car ownership budget planner",
    shortName: "Ownership planner",
    description:
      "Build a full annual picture of what your car costs, month by month, including the bills people forget.",
    href: "/tools/ownership-budget-planner",
    group: "Own",
    duration: "4 min",
  },
];

export const toolBySlug = (slug: string) => tools.find((t) => t.slug === slug);

export const ukReference = {
  lastChecked: "7 December 2026",
  petrolPpl: 152.5,
  dieselPpl: 186.0,
  electricityPpkwh: 26.32,
  publicRapidPpkwh: 79,
  vedStandard: 200,
  vedExpensiveSupplement: 440,
  motMaxFee: 54.85,
  fuelSources:
    "UK average pump prices, 7 December 2026 (Fuel Finder station averages). Editable in every calculator.",
  electricitySource:
    "Ofgem price cap, 1 October to 31 December 2026: 26.32p/kWh average unit rate, England, Scotland and Wales.",
  vedSource:
    "GOV.UK vehicle tax rates, 2026/27: £200 standard rate for cars registered after April 2017; £440 expensive-car supplement for list prices over £40,000 (£50,000 for electric cars).",
  motSource: "DVSA maximum MOT fee for cars: £54.85.",
} as const;
