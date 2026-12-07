import type { SearchEntry } from "@/lib/content/types";
import { articles, articleHref } from "@/lib/content/articles";
import { reviews } from "@/lib/content/reviews";
import { categoryById } from "@/lib/content/taxonomy";
import { vehicles } from "@/lib/vehicles";
import { vehicleName } from "@/lib/format";
import { tools } from "@/lib/site";

const staticPages: SearchEntry[] = [
  {
    id: "page-home",
    type: "Page",
    title: "Home",
    description: "The Motoring Index front page: lead stories, reviews, tools and guides.",
    href: "/",
    category: "The Motoring Index",
    keywords: "home front page latest",
  },
  {
    id: "page-reviews",
    type: "Page",
    title: "Car reviews",
    description: "Every vehicle assessed by The Motoring Index, scored out of ten.",
    href: "/reviews",
    category: "Reviews",
    keywords: "car review scores ratings verdict",
  },
  {
    id: "page-manufacturers",
    type: "Page",
    title: "Manufacturer directory",
    description: "Browse UK car manufacturers and their models.",
    href: "/reviews/manufacturers",
    category: "Reviews",
    keywords: "manufacturers brands marques directory",
  },
  {
    id: "page-news",
    type: "Page",
    title: "Automotive news",
    description: "UK motoring news, electric vehicles, technology and industry analysis.",
    href: "/news",
    category: "News",
    keywords: "news latest automotive industry",
  },
  {
    id: "page-buying-selling",
    type: "Page",
    title: "Buying & selling centre",
    description: "Guides, checklists and valuation help for buying or selling a car.",
    href: "/buying-selling",
    category: "Buying & Selling",
    keywords: "buying selling part exchange used car dealer private",
  },
  {
    id: "page-valuation",
    type: "Page",
    title: "Vehicle valuation",
    description: "An indicative value range for a used car, with a clear explanation of its limits.",
    href: "/buying-selling/valuation",
    category: "Buying & Selling",
    keywords: "car valuation value used car worth price",
  },
  {
    id: "page-checklists",
    type: "Page",
    title: "Vehicle buying checklist",
    description: "A 40-point interactive inspection checklist for any used car.",
    href: "/tools/inspection-checklist",
    category: "Tools",
    keywords: "inspection checklist buying test drive",
  },
  {
    id: "page-ev",
    type: "Page",
    title: "Electric vehicle centre",
    description: "EV buying advice, charging guides, battery information and running costs.",
    href: "/electric-vehicles",
    category: "Electric Vehicles",
    keywords: "electric ev charging battery range hybrid",
  },
  {
    id: "page-rental",
    type: "Page",
    title: "Car rental centre",
    description: "Independent guidance on hiring a car in the UK, plus a rental cost calculator.",
    href: "/car-rental",
    category: "Car Rental",
    keywords: "car hire rental airport insurance deposit mileage",
  },
  {
    id: "page-finance",
    type: "Page",
    title: "Car finance & savings",
    description: "Finance, affordability, savings and the real cost of owning a car.",
    href: "/car-finance",
    category: "Car Finance",
    keywords: "finance savings affordability pcp hp loan",
  },
  {
    id: "page-guides",
    type: "Page",
    title: "Guides",
    description: "Practical motoring guides on buying, ownership, maintenance, finance and EVs.",
    href: "/guides",
    category: "Guides",
    keywords: "guides advice how to",
  },
  {
    id: "page-about",
    type: "Page",
    title: "About The Motoring Index",
    description: "Who we are, how we work and how we stay independent.",
    href: "/about",
    category: "About",
    keywords: "about editorial independence digital infohub",
  },
  {
    id: "page-methodology",
    type: "Page",
    title: "Review methodology",
    description: "How The Motoring Index scores cars, and how we label research-based reviews.",
    href: "/about/review-methodology",
    category: "About",
    keywords: "methodology scores review research road test",
  },
  {
    id: "page-search",
    type: "Page",
    title: "Search",
    description: "Search articles, reviews, vehicles, guides and tools.",
    href: "/search",
    category: "Search",
    keywords: "search find",
  },
];

export function buildSearchIndex(): SearchEntry[] {
  const articleEntries: SearchEntry[] = articles.map((article) => ({
    id: `article-${article.slug}`,
    type: article.section === "news" ? "News" : "Guide",
    title: article.title,
    description: article.standfirst,
    href: articleHref(article),
    category: categoryById(article.category).label,
    date: article.publishedAt,
    keywords: [article.tags.join(" "), article.category, article.author].join(" "),
  }));

  const reviewEntries: SearchEntry[] = reviews.map((review) => {
    const vehicle = vehicles.find((item) => item.id === review.vehicleId);
    return {
      id: `review-${review.slug}`,
      type: "Review",
      title: review.title,
      description: review.standfirst,
      href: `/reviews/${review.slug}`,
      category: "Car Reviews",
      date: review.publishedAt,
      keywords: [
        vehicle?.manufacturer ?? "",
        vehicle?.model ?? "",
        vehicle?.bodyType ?? "",
        vehicle?.fuelType ?? "",
        "review score verdict",
      ].join(" "),
    };
  });

  const vehicleEntries: SearchEntry[] = vehicles.map((vehicle) => ({
    id: `vehicle-${vehicle.id}`,
    type: "Vehicle",
    title: vehicleName(vehicle.manufacturer, vehicle.model),
    description: `${vehicle.variant} · ${vehicle.fuelType} · ${vehicle.bodyType}`,
    href: `/tools/car-finder?q=${encodeURIComponent(
      vehicleName(vehicle.manufacturer, vehicle.model),
    )}`,
    category: "Vehicle database",
    keywords: [
      vehicle.variant,
      vehicle.fuelType,
      vehicle.bodyType,
      vehicle.transmission,
      vehicle.size,
      vehicle.manufacturer,
      vehicle.model,
    ].join(" "),
  }));

  const toolEntries: SearchEntry[] = tools.map((tool) => ({
    id: `tool-${tool.slug}`,
    type: "Tool",
    title: tool.name,
    description: tool.description,
    href: tool.href,
    category: "Tools",
    keywords: [
      "calculator",
      "tool",
      tool.group,
      tool.shortName,
      "free",
    ].join(" "),
  }));

  return [
    ...articleEntries,
    ...reviewEntries,
    ...vehicleEntries,
    ...toolEntries,
    ...staticPages,
  ];
}

export { scoreEntry, searchEntries } from "@/lib/search-score";
