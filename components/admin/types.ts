import type {
  Article,
  CategoryId,
  Review,
  Section,
  Vehicle,
} from "@/lib/content/types";

export type ArticleStatus = "Draft" | "Scheduled" | "Published";

export type AdminArticle = Article & {
  id: string;
  status: ArticleStatus;
  scheduledFor?: string;
  seoTitle?: string;
  seoDescription?: string;
  adminUpdatedAt: string;
};

export type AdminReview = Review & {
  id: string;
  seoTitle?: string;
  seoDescription?: string;
  adminUpdatedAt: string;
};

export type HomepageSettings = {
  leadSlug: string;
  reviewSlugs: string[];
  toolSlugs: string[];
  sections: { id: string; label: string; visible: boolean }[];
};

export type CategorySettings = {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  order: number;
};

export type PartnerPlacement = {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
};

export type PartnerSettings = {
  name: string;
  label: string;
  url: string;
  description: string;
  ctaLabel: string;
  sponsored: boolean;
  placements: PartnerPlacement[];
};

export type ReferenceSettings = {
  lastChecked: string;
  petrolPpl: number;
  dieselPpl: number;
  electricityPpkwh: number;
  publicRapidPpkwh: number;
  vedStandard: number;
  vedExpensiveSupplement: number;
  motMaxFee: number;
  fuelSources: string;
  electricitySource: string;
  vedSource: string;
  motSource: string;
};

export type SeoSettings = {
  defaultTitle: string;
  defaultDescription: string;
};

export type AdminSettings = {
  homepage: HomepageSettings;
  categories: CategorySettings[];
  partner: PartnerSettings;
  reference: ReferenceSettings;
  seo: SeoSettings;
};

export type AdminStore = {
  version: 1;
  articles: AdminArticle[];
  reviews: AdminReview[];
  vehicles: Vehicle[];
  settings: AdminSettings;
  updatedAt: string;
};

export type AdminPanelId =
  | "overview"
  | "articles"
  | "reviews"
  | "vehicles"
  | "homepage"
  | "categories"
  | "partner"
  | "reference"
  | "seo";

export type AdminPanelDefinition = {
  id: AdminPanelId;
  label: string;
  hint: string;
};

export const ADMIN_PANELS: AdminPanelDefinition[] = [
  { id: "overview", label: "Overview", hint: "Status of the desk" },
  { id: "articles", label: "Articles", hint: "Write and edit" },
  { id: "reviews", label: "Reviews", hint: "Vehicle assessments" },
  { id: "vehicles", label: "Vehicles", hint: "Reference catalogue" },
  { id: "homepage", label: "Homepage", hint: "Lead and features" },
  { id: "categories", label: "Categories", hint: "Sections and labels" },
  { id: "partner", label: "Partner & sponsored", hint: "Digital Infohub" },
  { id: "reference", label: "Reference values", hint: "Prices and tax" },
  { id: "seo", label: "SEO", hint: "Metadata and checks" },
];

export const ARTICLE_STATUSES: ArticleStatus[] = [
  "Draft",
  "Scheduled",
  "Published",
];

export const SECTION_LABELS: Record<Section, string> = {
  news: "News",
  guides: "Guides",
};

export const SCORE_FIELDS: { key: keyof Review["scores"]; label: string }[] = [
  { key: "design", label: "Exterior design" },
  { key: "interior", label: "Interior quality" },
  { key: "comfort", label: "Comfort" },
  { key: "driving", label: "Driving experience" },
  { key: "performance", label: "Performance" },
  { key: "technology", label: "Technology" },
  { key: "practicality", label: "Practicality" },
  { key: "safety", label: "Safety" },
  { key: "runningCosts", label: "Running costs" },
  { key: "value", label: "Value for money" },
];

export const HOMEPAGE_SECTION_LABELS: Record<string, string> = {
  lead: "Lead story",
  latest: "Latest stories",
  reviews: "Featured reviews",
  finder: "Find your next car",
  tools: "Motoring tools",
  guides: "Latest guides",
  newsletter: "Newsletter",
};

export const DEFAULT_HOMEPAGE_SECTIONS = [
  "lead",
  "latest",
  "reviews",
  "finder",
  "tools",
  "guides",
  "newsletter",
].map((id) => ({
  id,
  label: HOMEPAGE_SECTION_LABELS[id] ?? id,
  visible: true,
}));
