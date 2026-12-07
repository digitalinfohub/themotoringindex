import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { basePath } from "@/lib/paths";
import { articles, articleHref } from "@/lib/content/articles";
import { reviews } from "@/lib/content/reviews";
import { manufacturerSlug, manufacturers } from "@/lib/vehicles";
import { tools } from "@/lib/site";

export const dynamic = "force-static";

const base = `${site.url.replace(/\/$/, "")}${basePath}`;
const pageUrl = (path: string) => `${base}${path === "/" ? "/" : `${path}/`}`;

const staticPaths: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/reviews", priority: 0.9 },
  { path: "/reviews/manufacturers", priority: 0.7 },
  { path: "/news", priority: 0.9 },
  { path: "/news/topic/electric-vehicles", priority: 0.6 },
  { path: "/news/topic/technology", priority: 0.6 },
  { path: "/news/topic/industry", priority: 0.6 },
  { path: "/news/topic/performance", priority: 0.5 },
  { path: "/guides", priority: 0.9 },
  { path: "/guides/topic/buying-advice", priority: 0.7 },
  { path: "/guides/topic/selling-advice", priority: 0.7 },
  { path: "/guides/topic/ownership", priority: 0.7 },
  { path: "/guides/topic/maintenance", priority: 0.6 },
  { path: "/guides/topic/finance", priority: 0.7 },
  { path: "/guides/topic/electric-vehicles", priority: 0.7 },
  { path: "/guides/topic/car-technology", priority: 0.6 },
  { path: "/buying-selling", priority: 0.9 },
  { path: "/buying-selling/buying-a-car", priority: 0.8 },
  { path: "/buying-selling/selling-a-car", priority: 0.8 },
  { path: "/buying-selling/first-car", priority: 0.7 },
  { path: "/buying-selling/valuation", priority: 0.8 },
  { path: "/buying-selling/checklists", priority: 0.7 },
  { path: "/electric-vehicles", priority: 0.9 },
  { path: "/car-rental", priority: 0.8 },
  { path: "/car-finance", priority: 0.8 },
  { path: "/tools", priority: 0.9 },
  { path: "/about", priority: 0.5 },
  { path: "/about/editorial-standards", priority: 0.4 },
  { path: "/about/review-methodology", priority: 0.4 },
  { path: "/about/corrections-policy", priority: 0.3 },
  { path: "/about/contact", priority: 0.4 },
  { path: "/privacy-policy", priority: 0.2 },
  { path: "/cookie-policy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
  { path: "/affiliate-disclosure", priority: 0.3 },
  { path: "/sponsored-content-policy", priority: 0.3 },
  { path: "/accessibility", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date("2026-12-07T09:00:00Z");

  const staticEntries = staticPaths.map((entry) => ({
    url: pageUrl(entry.path),
    lastModified: now,
    changeFrequency: entry.path === "/" ? ("daily" as const) : ("weekly" as const),
    priority: entry.priority,
  }));

  const articleEntries = articles.map((article) => ({
    url: pageUrl(articleHref(article)),
    lastModified: new Date(article.updatedAt ?? article.publishedAt),
    changeFrequency: "monthly" as const,
    priority: article.lead ? 0.9 : 0.7,
  }));

  const reviewEntries = reviews.map((review) => ({
    url: pageUrl(`/reviews/${review.slug}`),
    lastModified: new Date(review.updatedAt ?? review.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const manufacturerEntries = manufacturers.map((manufacturer) => ({
    url: pageUrl(`/reviews/manufacturers/${manufacturerSlug(manufacturer)}`),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  const toolEntries = tools.map((tool) => ({
    url: pageUrl(tool.href),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    ...staticEntries,
    ...articleEntries,
    ...reviewEntries,
    ...manufacturerEntries,
    ...toolEntries,
  ];
}
