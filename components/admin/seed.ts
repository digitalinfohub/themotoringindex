import { articles } from "@/lib/content/articles";
import { reviews } from "@/lib/content/reviews";
import { categories } from "@/lib/content/taxonomy";
import { site, tools, ukReference } from "@/lib/site";
import { vehicles } from "@/lib/vehicles";
import type {
  AdminArticle,
  AdminReview,
  AdminStore,
  PartnerSettings,
  ReferenceSettings,
} from "@/components/admin/types";
import { DEFAULT_HOMEPAGE_SECTIONS } from "@/components/admin/types";

/**
 * Server-side seed builder. Editorial content is imported here, then passed to
 * the client once. The client only ever reads/writes its own working copy.
 */
export function createSeedStore(): AdminStore {
  const seedArticles: AdminArticle[] = articles.map((article) => ({
    ...article,
    id: `article-${article.slug}`,
    status: "Published",
    seoTitle: article.title,
    seoDescription: article.standfirst,
    adminUpdatedAt: article.updatedAt ?? article.publishedAt,
  }));

  const seedReviews: AdminReview[] = reviews.map((review) => ({
    ...review,
    id: `review-${review.slug}`,
    seoTitle: review.title,
    seoDescription: review.standfirst,
    adminUpdatedAt: review.updatedAt ?? review.publishedAt,
  }));

  const lead = seedArticles.find((article) => article.lead) ?? seedArticles[0];

  const partner: PartnerSettings = {
    name: site.digitalInfohub.name,
    label: "Sponsored · Partner",
    url: site.digitalInfohub.url,
    description:
      "Discover Digital Infohub for technology insights, digital tools, AI developments and useful online resources.",
    ctaLabel: "Explore Digital Infohub",
    sponsored: true,
    placements: [
      {
        id: "about",
        label: "About page",
        description: "Partner box on the About page.",
        enabled: true,
      },
      {
        id: "tools",
        label: "Tools index",
        description: "Partner box in the tools sidebar.",
        enabled: true,
      },
      {
        id: "article",
        label: "Article rail",
        description: "Optional partner box in article sidebars.",
        enabled: false,
      },
      {
        id: "footer",
        label: "Footer credit",
        description: "Permanent 'Website built by Digital Infohub' credit.",
        enabled: true,
      },
    ],
  };

  const reference: ReferenceSettings = {
    lastChecked: ukReference.lastChecked,
    petrolPpl: ukReference.petrolPpl,
    dieselPpl: ukReference.dieselPpl,
    electricityPpkwh: ukReference.electricityPpkwh,
    publicRapidPpkwh: ukReference.publicRapidPpkwh,
    vedStandard: ukReference.vedStandard,
    vedExpensiveSupplement: ukReference.vedExpensiveSupplement,
    motMaxFee: ukReference.motMaxFee,
    fuelSources: ukReference.fuelSources,
    electricitySource: ukReference.electricitySource,
    vedSource: ukReference.vedSource,
    motSource: ukReference.motSource,
  };

  return {
    version: 1,
    articles: seedArticles,
    reviews: seedReviews,
    vehicles: vehicles.map((vehicle) => ({ ...vehicle })),
    settings: {
      homepage: {
        leadSlug: lead?.slug ?? "",
        reviewSlugs: seedReviews.slice(0, 3).map((review) => review.slug),
        toolSlugs: tools.slice(0, 4).map((tool) => tool.slug),
        sections: DEFAULT_HOMEPAGE_SECTIONS.map((section) => ({ ...section })),
      },
      categories: categories.map((category, index) => ({
        id: category.id,
        label: category.label,
        shortLabel: category.shortLabel,
        description: category.description,
        order: index,
      })),
      partner,
      reference,
      seo: {
        defaultTitle: "The Motoring Index — Cars. Reviews. Knowledge.",
        defaultDescription: site.description,
      },
    },
    updatedAt: new Date().toISOString(),
  };
}
