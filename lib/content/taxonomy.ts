import type { Author, CategoryId } from "@/lib/content/types";

export const categories: {
  id: CategoryId;
  label: string;
  shortLabel: string;
  slug: string;
  description: string;
  href: string;
  section: "news" | "guides";
}[] = [
  {
    id: "car-reviews",
    label: "Car Reviews",
    shortLabel: "Reviews",
    slug: "car-reviews",
    description:
      "Our assessment of the cars that matter in the UK market, scored consistently across ten categories.",
    href: "/reviews",
    section: "guides",
  },
  {
    id: "automotive-news",
    label: "Automotive News",
    shortLabel: "News",
    slug: "automotive-news",
    description:
      "What is happening in the UK car market, explained without the press-release language.",
    href: "/news",
    section: "news",
  },
  {
    id: "buying-advice",
    label: "Buying Advice",
    shortLabel: "Buying",
    slug: "buying-advice",
    description:
      "Practical help with choosing, checking and negotiating on your next car.",
    href: "/buying-selling/buying-a-car",
    section: "guides",
  },
  {
    id: "selling-advice",
    label: "Selling Advice",
    shortLabel: "Selling",
    slug: "selling-advice",
    description:
      "How to present, price and sell a used car safely in the UK.",
    href: "/buying-selling/selling-a-car",
    section: "guides",
  },
  {
    id: "car-finance",
    label: "Car Finance",
    shortLabel: "Finance",
    slug: "car-finance",
    description:
      "Loans, PCP, hire purchase, deposits and the true cost of borrowing.",
    href: "/guides/topic/finance",
    section: "guides",
  },
  {
    id: "electric-vehicles",
    label: "Electric Vehicles",
    shortLabel: "EVs",
    slug: "electric-vehicles",
    description:
      "Buying, charging, running and living with electric and hybrid cars in the UK.",
    href: "/electric-vehicles",
    section: "guides",
  },
  {
    id: "car-technology",
    label: "Car Technology",
    shortLabel: "Technology",
    slug: "car-technology",
    description:
      "Infotainment, driver assistance, software and the technology changing how cars work.",
    href: "/news/topic/technology",
    section: "news",
  },
  {
    id: "performance-cars",
    label: "Performance Cars",
    shortLabel: "Performance",
    slug: "performance-cars",
    description:
      "Hot hatches, sports saloons and the cars built for the drive home.",
    href: "/news/topic/performance",
    section: "news",
  },
  {
    id: "ownership",
    label: "Ownership",
    shortLabel: "Ownership",
    slug: "ownership",
    description:
      "Servicing, insurance, MOTs, tyres and the cost of keeping a car on the road.",
    href: "/guides/topic/ownership",
    section: "guides",
  },
  {
    id: "industry-insights",
    label: "Industry Insights",
    shortLabel: "Industry",
    slug: "industry-insights",
    description:
      "Analysis of pricing, policy and the business of selling cars in Britain.",
    href: "/news/topic/industry",
    section: "news",
  },
];

export const categoryById = (id: CategoryId) =>
  categories.find((c) => c.id === id) ?? categories[0];

export const authors: Author[] = [
  {
    id: "editorial-desk",
    name: "The Motoring Index Editorial Desk",
    role: "Editorial",
    focus: "Buying advice, ownership and the UK car market",
    bio: "The editorial desk writes and edits The Motoring Index's practical guides, news analysis and buying advice. Every piece is written for UK drivers and reviewed against our editorial standards before publication.",
  },
  {
    id: "reviews-desk",
    name: "The Motoring Index Reviews Desk",
    role: "Reviews",
    focus: "Vehicle assessments and comparison testing",
    bio: "The reviews desk compiles our vehicle assessments. Every review states its basis: research-based assessments draw on manufacturer data, published specifications and owner evidence, while road tests are clearly labelled as such.",
  },
  {
    id: "finance-desk",
    name: "The Motoring Index Finance Desk",
    role: "Finance",
    focus: "Car finance, budgeting and the cost of ownership",
    bio: "The finance desk covers car finance products, affordability and ownership costs. Its work is educational and never a personal recommendation or a lending decision.",
  },
  {
    id: "technology-desk",
    name: "The Motoring Index Technology Desk",
    role: "Technology",
    focus: "EVs, software-defined cars and driver assistance",
    bio: "The technology desk covers electric vehicles, charging, in-car software and driver assistance systems, with a focus on what the technology means for ordinary drivers.",
  },
];

export const authorById = (id: string) =>
  authors.find((a) => a.id === id) ?? authors[0];
