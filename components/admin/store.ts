import type { Article, Review, Vehicle } from "@/lib/content/types";
import type {
  AdminArticle,
  AdminReview,
  AdminStore,
  ArticleStatus,
  PartnerSettings,
  ReferenceSettings,
} from "@/components/admin/types";
import { ARTICLE_STATUSES } from "@/components/admin/types";

export const STORAGE_KEY = "tmi-content-desk-v1";

/* -------------------------------------------------------------------------- */
/* Identity and paths                                                         */
/* -------------------------------------------------------------------------- */

export function newId(prefix: string): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function articlePath(article: Pick<AdminArticle, "section" | "slug">) {
  return article.section === "news" ? `/news/${article.slug}` : `/guides/${article.slug}`;
}

export function reviewPath(review: Pick<AdminReview, "slug">) {
  return `/reviews/${review.slug}`;
}

export const isArticleStatus = (value: unknown): value is ArticleStatus =>
  typeof value === "string" && ARTICLE_STATUSES.includes(value as ArticleStatus);

export function formatDateTime(iso: string | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function formatDay(iso: string | undefined): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function todayInput(): string {
  return new Date().toISOString().slice(0, 10);
}

/* -------------------------------------------------------------------------- */
/* Blank records                                                              */
/* -------------------------------------------------------------------------- */

export function createBlankArticle(): AdminArticle {
  return {
    id: newId("article"),
    slug: "",
    title: "",
    standfirst: "",
    category: "buying-advice",
    section: "guides",
    image: "/img/hero.jpg",
    imageAlt: "",
    imageCredit: "Illustrative photography",
    author: "editorial-desk",
    publishedAt: todayInput(),
    readingMinutes: 6,
    tags: [],
    takeaways: [],
    body: "",
    status: "Draft",
    seoTitle: "",
    seoDescription: "",
    adminUpdatedAt: new Date().toISOString(),
  };
}

export function createBlankReview(vehicleId = ""): AdminReview {
  return {
    id: newId("review"),
    slug: "",
    vehicleId,
    title: "",
    standfirst: "",
    image: "/img/hero.jpg",
    imageAlt: "",
    author: "reviews-desk",
    publishedAt: todayInput(),
    basis: "Research-based",
    scores: {
      design: 5,
      interior: 5,
      comfort: 5,
      driving: 5,
      performance: 5,
      technology: 5,
      practicality: 5,
      safety: 5,
      runningCosts: 5,
      value: 5,
    },
    overall: 5,
    pros: [],
    cons: [],
    verdict: "",
    bestFor: [],
    body: "",
    seoTitle: "",
    seoDescription: "",
    adminUpdatedAt: new Date().toISOString(),
  };
}

/* -------------------------------------------------------------------------- */
/* Validation                                                                 */
/* -------------------------------------------------------------------------- */

export type FieldErrors = Record<string, string>;

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function validateArticle(
  article: AdminArticle,
  allArticles: AdminArticle[],
): FieldErrors {
  const errors: FieldErrors = {};

  if (!article.title.trim()) errors.title = "A headline is required.";
  if (!article.slug.trim()) {
    errors.slug = "A URL slug is required.";
  } else if (!slugPattern.test(article.slug)) {
    errors.slug = "Use lowercase letters, numbers and single hyphens.";
  } else if (allArticles.some((item) => item.id !== article.id && item.slug === article.slug)) {
    errors.slug = "Another article already uses this slug.";
  }
  if (!article.standfirst.trim()) {
    errors.standfirst = "Add a standfirst — it is the summary used on cards and in search.";
  }
  if (!article.image.trim()) errors.image = "An image path is required.";
  if (!article.imageAlt.trim()) {
    errors.imageAlt = "Alt text is required for accessibility and image search.";
  }
  if (!article.publishedAt) errors.publishedAt = "Choose a publication date.";
  if (!article.author) errors.author = "Choose a byline.";
  if (!article.readingMinutes || article.readingMinutes < 1) {
    errors.readingMinutes = "Reading time must be at least one minute.";
  }
  if (!article.body.trim()) {
    errors.body = "The article body is empty.";
  } else if (article.body.trim().length < 200) {
    errors.body = "Add at least a few paragraphs before publishing.";
  }
  if (article.status === "Scheduled" && !article.scheduledFor) {
    errors.scheduledFor = "Choose a date and time for a scheduled article.";
  }
  return errors;
}

export function validateReview(
  review: AdminReview,
  allReviews: AdminReview[],
): FieldErrors {
  const errors: FieldErrors = {};

  if (!review.title.trim()) errors.title = "A review headline is required.";
  if (!review.slug.trim()) {
    errors.slug = "A URL slug is required.";
  } else if (!slugPattern.test(review.slug)) {
    errors.slug = "Use lowercase letters, numbers and single hyphens.";
  } else if (allReviews.some((item) => item.id !== review.id && item.slug === review.slug)) {
    errors.slug = "Another review already uses this slug.";
  }
  if (!review.vehicleId) errors.vehicleId = "Link the review to a vehicle.";
  if (!review.standfirst.trim()) errors.standfirst = "Add a standfirst.";
  if (!review.image.trim()) errors.image = "An image path is required.";
  if (!review.imageAlt.trim()) errors.imageAlt = "Alt text is required.";
  if (!review.verdict.trim()) errors.verdict = "Write a verdict.";
  if (!review.body.trim() || review.body.trim().length < 200) {
    errors.body = "Add the review body (at least a few paragraphs).";
  }
  if (!review.publishedAt) errors.publishedAt = "Choose a publication date.";
  if (!review.pros.length) errors.pros = "Add at least one advantage.";
  if (!review.cons.length) errors.cons = "Add at least one disadvantage.";
  for (const [key, value] of Object.entries(review.scores)) {
    if (!Number.isFinite(value) || value < 0 || value > 10) {
      errors[`score-${key}`] = "Scores must be between 0 and 10.";
    }
  }
  return errors;
}

export function validateVehicle(vehicle: Vehicle): FieldErrors {
  const errors: FieldErrors = {};
  if (!vehicle.manufacturer.trim()) errors.manufacturer = "Manufacturer is required.";
  if (!vehicle.model.trim()) errors.model = "Model is required.";
  if (!vehicle.variant.trim()) errors.variant = "Variant is required.";
  if (!vehicle.priceFrom || vehicle.priceFrom <= 0) errors.priceFrom = "Enter a positive price.";
  if (!vehicle.powerHp || vehicle.powerHp <= 0) errors.powerHp = "Enter a positive power figure.";
  if (!vehicle.seats || vehicle.seats < 1) errors.seats = "Seats must be at least 1.";
  if (!vehicle.bootLitres || vehicle.bootLitres <= 0) errors.bootLitres = "Enter a boot capacity.";
  if (!vehicle.imageAlt.trim()) errors.imageAlt = "Alt text is required.";
  if (!vehicle.summary.trim()) errors.summary = "Add a one-line summary.";
  return errors;
}

export function reviewAverage(scores: Review["scores"]): number {
  const values = Object.values(scores);
  if (!values.length) return 0;
  return Math.round((values.reduce((sum, value) => sum + value, 0) / values.length) * 10) / 10;
}

/* -------------------------------------------------------------------------- */
/* Export shapes                                                             */
/* -------------------------------------------------------------------------- */

export function stripAdminArticle(article: AdminArticle): Article {
  const {
    id: _id,
    status: _status,
    scheduledFor: _scheduledFor,
    seoTitle: _seoTitle,
    seoDescription: _seoDescription,
    adminUpdatedAt: _adminUpdatedAt,
    ...content
  } = article;
  return content;
}

export function stripAdminReview(review: AdminReview): Review {
  const {
    id: _id,
    seoTitle: _seoTitle,
    seoDescription: _seoDescription,
    adminUpdatedAt: _adminUpdatedAt,
    ...content
  } = review;
  return content;
}

const stringLiteral = (value: string) =>
  JSON.stringify(value).replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

function serialiseValue(value: unknown, indent = 2): string {
  if (value === null) return "null";
  if (value === undefined) return "undefined";
  if (Array.isArray(value)) {
    if (!value.length) return "[]";
    const inner = value
      .map((item) => `${" ".repeat(indent + 2)}${serialiseValue(item, indent + 2)}`)
      .join(",\n");
    return `[\n${inner},\n${" ".repeat(indent)}]`;
  }
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).filter(
      ([, item]) => item !== undefined,
    );
    if (!entries.length) return "{}";
    const inner = entries
      .map(
        ([key, item]) =>
          `${" ".repeat(indent + 2)}${key}: ${serialiseValue(item, indent + 2)}`,
      )
      .join(",\n");
    return `{\n${inner},\n${" ".repeat(indent)}}`;
  }
  if (typeof value === "string") return stringLiteral(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return "null";
}

function tsObjectBody(content: Article | Review, bodyIndent = 2): string {
  const entries = Object.entries(content).filter(([, value]) => value !== undefined);
  return entries
    .map(([key, value]) => {
      if (key === "body" && typeof value === "string") {
        const safe = value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
        return `${" ".repeat(bodyIndent)}${key}: \`${safe}\`,`;
      }
      return `${" ".repeat(bodyIndent)}${key}: ${serialiseValue(value, bodyIndent)},`;
    })
    .join("\n");
}

export function articleToTypeScript(article: AdminArticle): string {
  const content = stripAdminArticle(article);
  return `import type { Article } from "@/lib/content/types";

const article: Article = {
${tsObjectBody(content)}
};

export default article;
`;
}

export function reviewToTypeScript(review: AdminReview): string {
  const content = stripAdminReview(review);
  return `import type { Review } from "@/lib/content/types";

const review: Review = {
${tsObjectBody(content)}
};

export default review;
`;
}

export function referenceToTypeScript(reference: ReferenceSettings): string {
  const safe = (value: string) =>
    value.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
  return `export const ukReference = {
  lastChecked: ${stringLiteral(reference.lastChecked)},
  petrolPpl: ${reference.petrolPpl},
  dieselPpl: ${reference.dieselPpl},
  electricityPpkwh: ${reference.electricityPpkwh},
  publicRapidPpkwh: ${reference.publicRapidPpkwh},
  vedStandard: ${reference.vedStandard},
  vedExpensiveSupplement: ${reference.vedExpensiveSupplement},
  motMaxFee: ${reference.motMaxFee},
  fuelSources:
    \`${safe(reference.fuelSources)}\`,
  electricitySource:
    \`${safe(reference.electricitySource)}\`,
  vedSource:
    \`${safe(reference.vedSource)}\`,
  motSource: ${stringLiteral(reference.motSource)},
} as const;
`;
}

/* -------------------------------------------------------------------------- */
/* Persistence                                                               */
/* -------------------------------------------------------------------------- */

export function cloneStore(store: AdminStore): AdminStore {
  return JSON.parse(JSON.stringify(store)) as AdminStore;
}

export function loadStore(seed: AdminStore): { store: AdminStore; error?: string } {
  if (typeof window === "undefined") return { store: seed };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { store: cloneStore(seed) };
    const parsed = JSON.parse(raw) as unknown;
    const result = validateBundle(parsed);
    if (!result.ok) {
      return {
        store: cloneStore(seed),
        error:
          "The working copy in this browser could not be read, so the desk has been restored from the published content. Your previous local copy has not been overwritten until you save.",
      };
    }
    const store = mergeWithDefaults(result.store, seed);
    return { store };
  } catch {
    return {
      store: cloneStore(seed),
      error:
        "This browser blocked or corrupted local storage. The desk is running from the published content; nothing can be saved in this browser until storage is available.",
    };
  }
}

function mergeWithDefaults(store: AdminStore, seed: AdminStore): AdminStore {
  return {
    ...store,
    settings: {
      ...seed.settings,
      ...store.settings,
      homepage: {
        ...seed.settings.homepage,
        ...store.settings?.homepage,
        sections:
          store.settings?.homepage?.sections?.length
            ? store.settings.homepage.sections
            : seed.settings.homepage.sections,
      },
      partner: {
        ...seed.settings.partner,
        ...store.settings?.partner,
        placements:
          store.settings?.partner?.placements?.length
            ? store.settings.partner.placements
            : seed.settings.partner.placements,
      },
      reference: {
        ...seed.settings.reference,
        ...store.settings?.reference,
      },
      categories: store.settings?.categories?.length
        ? store.settings.categories
        : seed.settings.categories,
      seo: { ...seed.settings.seo, ...store.settings?.seo },
    },
  };
}

export function saveStore(store: AdminStore): { ok: boolean; error?: string } {
  if (typeof window === "undefined") return { ok: false };
  try {
    const payload = { ...store, updatedAt: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error:
        "Could not save to this browser's local storage (it may be full or disabled). Export a JSON bundle to avoid losing work.",
    };
  }
}

export function clearStore(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clear.
  }
}

/* -------------------------------------------------------------------------- */
/* Bundle validation                                                         */
/* -------------------------------------------------------------------------- */

export function validateBundle(input: unknown): {
  ok: boolean;
  errors: string[];
  store: AdminStore;
} {
  const errors: string[] = [];
  const emptyStore = {
    version: 1,
    articles: [],
    reviews: [],
    vehicles: [],
    settings: {
      homepage: { leadSlug: "", reviewSlugs: [], toolSlugs: [], sections: [] },
      categories: [],
      partner: {
        name: "",
        label: "",
        url: "",
        description: "",
        ctaLabel: "",
        sponsored: true,
        placements: [],
      },
      reference: {
        lastChecked: "",
        petrolPpl: 0,
        dieselPpl: 0,
        electricityPpkwh: 0,
        publicRapidPpkwh: 0,
        vedStandard: 0,
        vedExpensiveSupplement: 0,
        motMaxFee: 0,
        fuelSources: "",
        electricitySource: "",
        vedSource: "",
        motSource: "",
      },
      seo: { defaultTitle: "", defaultDescription: "" },
    },
    updatedAt: new Date().toISOString(),
  } as AdminStore;

  if (!input || typeof input !== "object") {
    return { ok: false, errors: ["The file is not a JSON object."], store: emptyStore };
  }

  const data = input as Partial<AdminStore>;

  if (data.version !== 1) errors.push("Unsupported bundle version. Expected version 1.");
  if (!Array.isArray(data.articles)) errors.push("Missing or invalid articles array.");
  if (!Array.isArray(data.reviews)) errors.push("Missing or invalid reviews array.");
  if (!Array.isArray(data.vehicles)) errors.push("Missing or invalid vehicles array.");
  if (!data.settings || typeof data.settings !== "object") {
    errors.push("Missing settings object.");
  }

  if (Array.isArray(data.articles)) {
    const seen = new Set<string>();
    data.articles.forEach((article, index) => {
      if (!article || typeof article !== "object") {
        errors.push(`Article ${index + 1} is not an object.`);
        return;
      }
      if (!article.id) errors.push(`Article ${index + 1} is missing an id.`);
      if (!article.slug) errors.push(`Article ${index + 1} is missing a slug.`);
      if (!isArticleStatus(article.status)) {
        errors.push(`Article ${index + 1} has an invalid status.`);
      }
      if (article.id && seen.has(article.id)) {
        errors.push(`Duplicate article id "${article.id}".`);
      }
      if (article.id) seen.add(article.id);
    });
  }

  if (Array.isArray(data.reviews)) {
    const seen = new Set<string>();
    data.reviews.forEach((review, index) => {
      if (!review || typeof review !== "object") {
        errors.push(`Review ${index + 1} is not an object.`);
        return;
      }
      if (!review.id) errors.push(`Review ${index + 1} is missing an id.`);
      if (!review.slug) errors.push(`Review ${index + 1} is missing a slug.`);
      if (!review.scores || typeof review.scores !== "object") {
        errors.push(`Review ${index + 1} is missing scores.`);
      }
      if (review.id && seen.has(review.id)) {
        errors.push(`Duplicate review id "${review.id}".`);
      }
      if (review.id) seen.add(review.id);
    });
  }

  if (Array.isArray(data.vehicles)) {
    data.vehicles.forEach((vehicle, index) => {
      if (!vehicle || typeof vehicle !== "object" || !vehicle.id) {
        errors.push(`Vehicle ${index + 1} is missing an id.`);
      }
    });
  }

  return {
    ok: errors.length === 0,
    errors,
    store: errors.length ? emptyStore : (data as AdminStore),
  };
}

/* -------------------------------------------------------------------------- */
/* Downloads                                                                 */
/* -------------------------------------------------------------------------- */

export function downloadFile(filename: string, contents: string, type: string): void {
  if (typeof document === "undefined") return;
  const blob = new Blob([contents], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export const partnerDefaults: Pick<PartnerSettings, "url"> = {
  url: "https://digitalinfohub.net",
};
