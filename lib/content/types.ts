export type CategoryId =
  | "car-reviews"
  | "automotive-news"
  | "buying-advice"
  | "selling-advice"
  | "car-finance"
  | "electric-vehicles"
  | "car-technology"
  | "performance-cars"
  | "ownership"
  | "industry-insights";

export type Section = "news" | "guides";

export type Article = {
  slug: string;
  title: string;
  standfirst: string;
  category: CategoryId;
  section: Section;
  image: string;
  imageAlt: string;
  imageCredit?: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  tags: string[];
  featured?: boolean;
  lead?: boolean;
  takeaways?: string[];
  body: string;
  related?: string[];
  sources?: { label: string; url?: string }[];
  disclaimer?: string;
};

export type ScoreKey =
  | "design"
  | "interior"
  | "comfort"
  | "driving"
  | "performance"
  | "technology"
  | "practicality"
  | "safety"
  | "runningCosts"
  | "value";

export type Review = {
  slug: string;
  vehicleId: string;
  title: string;
  standfirst: string;
  image: string;
  imageAlt: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  basis: "Research-based" | "Road test";
  scores: Record<ScoreKey, number>;
  overall: number;
  pros: string[];
  cons: string[];
  verdict: string;
  bestFor: string[];
  body: string;
  related?: string[];
  sources?: { label: string; url?: string }[];
};

export type VehicleFuel =
  | "Petrol"
  | "Diesel"
  | "Hybrid"
  | "Plug-in hybrid"
  | "Electric";

export type Vehicle = {
  id: string;
  manufacturer: string;
  model: string;
  variant: string;
  year: number;
  bodyType: string;
  fuelType: VehicleFuel;
  transmission: "Manual" | "Automatic";
  seats: number;
  doors: number;
  bootLitres: number;
  powerHp: number;
  zeroTo62: number | null;
  topSpeedMph: number;
  economyMpg: number | null;
  economyMpge: number | null;
  rangeMiles: number | null;
  batteryKwh: number | null;
  co2: number;
  priceFrom: number;
  warrantyYears: number;
  warrantyMiles: number;
  size: "Small" | "Medium" | "Large";
  availability: "New" | "Used" | "New & used";
  image: string;
  imageAlt: string;
  summary: string;
  reviewSlug?: string;
};

export type SearchEntry = {
  id: string;
  type: "Article" | "News" | "Review" | "Vehicle" | "Guide" | "Tool" | "Page";
  title: string;
  description: string;
  href: string;
  category: string;
  date?: string;
  keywords: string;
};

export type Author = {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: string;
};
