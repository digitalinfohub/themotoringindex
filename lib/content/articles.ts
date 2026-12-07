import { articles as rawArticles } from "@/content/generated/articles";
import type { Article, CategoryId, Section } from "@/lib/content/types";
import { categoryById } from "@/lib/content/taxonomy";

const byNewest = (a: Article, b: Article) =>
  new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();

export const articles: Article[] = [...rawArticles].sort(byNewest);

export const getArticle = (slug: string) =>
  articles.find((article) => article.slug === slug);

export const articlesBySection = (section: Section) =>
  articles.filter((article) => article.section === section);

export const articlesByCategory = (category: CategoryId) =>
  articles.filter((article) => article.category === category);

export const articlesByTopic = (topic: string) => {
  const aliases: Record<string, CategoryId[]> = {
    "buying-advice": ["buying-advice"],
    ownership: ["ownership"],
    maintenance: ["ownership"],
    finance: ["car-finance"],
    "electric-vehicles": ["electric-vehicles"],
    "car-technology": ["car-technology"],
    technology: ["car-technology"],
    industry: ["industry-insights"],
    performance: ["performance-cars"],
    news: ["automotive-news"],
  };
  const categories = aliases[topic];
  if (!categories) return [];
  return articles.filter((article) => categories.includes(article.category));
};

export const articleHref = (article: Article) =>
  article.section === "news" ? `/news/${article.slug}` : `/guides/${article.slug}`;

export const articleCategoryLabel = (article: Article) =>
  categoryById(article.category).label;

export const relatedArticlesFor = (article: Article, limit = 3) => {
  const explicit = (article.related ?? [])
    .map((slug) => getArticle(slug))
    .filter((item): item is Article => Boolean(item));
  if (explicit.length >= limit) return explicit.slice(0, limit);

  const fallback = articles.filter(
    (candidate) =>
      candidate.slug !== article.slug &&
      !explicit.some((item) => item.slug === candidate.slug) &&
      (candidate.category === article.category ||
        candidate.tags.some((tag) => article.tags.includes(tag))),
  );
  return [...explicit, ...fallback].slice(0, limit);
};

export const leadArticle =
  articles.find((article) => article.lead) ?? articles[0];

export const latestArticles = (limit = 6, exclude: string[] = []) =>
  articles
    .filter((article) => !exclude.includes(article.slug))
    .slice(0, limit);

export const popularTags = Array.from(
  new Set(articles.flatMap((article) => article.tags)),
).slice(0, 12);

export const articlesByAuthor = (authorId: string) =>
  articles.filter((article) => article.author === authorId);
