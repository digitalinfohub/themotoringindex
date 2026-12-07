import type { Metadata } from "next";
import { site } from "@/lib/site";
import { withBasePath } from "@/lib/paths";
import type { Article, Review } from "@/lib/content/types";
import { categoryById } from "@/lib/content/taxonomy";
import { reviewVehicle } from "@/lib/content/reviews";
import { vehicleName } from "@/lib/format";

type MetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noindex?: boolean;
  absoluteTitle?: boolean;
};

export const absoluteUrl = (path: string) =>
  new URL(withBasePath(path), site.url).toString();

export function buildMetadata({
  title,
  description,
  path,
  image = "/img/hero.jpg",
  type = "website",
  publishedTime,
  modifiedTime,
  noindex = false,
  absoluteTitle = false,
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large" },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: site.locale,
      type,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: title }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

export function articleMetadata(article: Article): Metadata {
  return buildMetadata({
    title: article.title,
    description: article.standfirst,
    path: article.section === "news" ? `/news/${article.slug}` : `/guides/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
  });
}

export function reviewMetadata(review: Review): Metadata {
  return buildMetadata({
    title: review.title,
    description: review.standfirst,
    path: `/reviews/${review.slug}`,
    image: review.image,
    type: "article",
    publishedTime: review.publishedAt,
    modifiedTime: review.updatedAt,
  });
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NewsMediaOrganization",
    name: site.name,
    url: absoluteUrl("/"),
    slogan: site.tagline,
    description: site.description,
    foundingDate: site.founded,
    email: site.email,
    sameAs: [site.digitalInfohub.url],
    publishingPrinciples: absoluteUrl("/about/editorial-standards"),
    correctionsPolicy: absoluteUrl("/about/corrections-policy"),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    inLanguage: "en-GB",
    publisher: { "@type": "Organization", name: site.name },
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/search")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(article: Article) {
  const path =
    article.section === "news" ? `/news/${article.slug}` : `/guides/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.standfirst,
    image: [absoluteUrl(article.image)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    articleSection: categoryById(article.category).label,
    inLanguage: "en-GB",
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    author: {
      "@type": "Organization",
      name: "The Motoring Index Editorial Desk",
      url: absoluteUrl("/about"),
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: site.name,
      url: absoluteUrl("/"),
    },
  };
}

export function reviewSchema(review: Review) {
  const vehicle = reviewVehicle(review);
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    name: review.title,
    reviewBody: `${review.verdict} This is a research-based assessment, not a physical road test.`,
    datePublished: review.publishedAt,
    dateModified: review.updatedAt ?? review.publishedAt,
    author: {
      "@type": "Organization",
      name: "The Motoring Index Reviews Desk",
      url: absoluteUrl("/about/review-methodology"),
    },
    publisher: {
      "@type": "NewsMediaOrganization",
      name: site.name,
      url: absoluteUrl("/"),
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.overall,
      bestRating: 10,
      worstRating: 0,
    },
    itemReviewed: {
      "@type": "Car",
      name: vehicle
        ? `${vehicleName(vehicle.manufacturer, vehicle.model)} ${vehicle.variant}`
        : review.title,
      brand: vehicle ? { "@type": "Brand", name: vehicle.manufacturer } : undefined,
      vehicleModelDate: vehicle ? String(vehicle.year) : undefined,
      bodyType: vehicle?.bodyType,
      fuelType: vehicle?.fuelType,
    },
    isAccessibleForFree: true,
  };
}

export function toolSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
    isAccessibleForFree: true,
  };
}
