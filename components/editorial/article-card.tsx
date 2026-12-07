import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/lib/content/types";
import { articleHref } from "@/lib/content/articles";
import { categoryById } from "@/lib/content/taxonomy";
import { formatDate } from "@/lib/format";

type Variant = "standard" | "compact" | "row" | "dark" | "feature";

const imageSizes: Record<Variant, string> = {
  standard: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  compact: "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw",
  row: "120px",
  dark: "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  feature: "(min-width: 1024px) 58vw, 100vw",
};

export function ArticleCard({
  article,
  variant = "standard",
  priority = false,
  showStandfirst = true,
}: {
  article: Article;
  variant?: Variant;
  priority?: boolean;
  showStandfirst?: boolean;
}) {
  const category = categoryById(article.category);
  const href = articleHref(article);
  const dark = variant === "dark";

  if (variant === "row") {
    return (
      <article className={`group ${dark ? "border-paper/15" : "border-line"} border-b`}>
        <Link href={href} className="flex gap-4 py-5">
          <div className="relative h-[84px] w-[120px] shrink-0 overflow-hidden bg-fog">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              sizes="120px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0">
            <p className={`meta mb-1 ${dark ? "text-paper/45" : ""}`}>
              {category.shortLabel}
            </p>
            <h3
              className={`text-[0.95rem] font-semibold leading-snug transition-colors group-hover:text-accent ${
                dark ? "text-paper" : "text-ink"
              }`}
            >
              {article.title}
            </h3>
            <p className={`mt-1.5 text-xs ${dark ? "text-paper/40" : "text-graphite"}`}>
              {formatDate(article.publishedAt)} · {article.readingMinutes} min read
            </p>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <article className="group card-hover">
      <Link href={href} className="block focus-visible:outline-offset-4">
        <div
          className={`relative overflow-hidden bg-fog ${
            variant === "compact" ? "aspect-[4/3]" : variant === "feature" ? "aspect-[16/10]" : "aspect-[3/2]"
          }`}
        >
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority={priority}
            sizes={imageSizes[variant]}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span
            className={`absolute left-3 top-3 px-2.5 py-1.5 font-mono text-[0.5625rem] uppercase tracking-[0.12em] ${
              dark ? "bg-paper text-ink" : "bg-paper/95 text-ink backdrop-blur"
            }`}
          >
            {category.shortLabel}
          </span>
        </div>
        <div className="pt-4">
          <h3
            className={`font-semibold leading-[1.22] tracking-[-0.015em] transition-colors duration-200 group-hover:text-accent ${
              variant === "compact" ? "text-[1.0625rem]" : "text-[1.25rem] sm:text-[1.3125rem]"
            } ${dark ? "text-paper" : "text-ink"}`}
          >
            {article.title}
          </h3>
          {showStandfirst ? (
            <p
              className={`mt-2 line-clamp-2 text-[0.875rem] leading-relaxed ${
                dark ? "text-paper/55" : "text-graphite"
              }`}
            >
              {article.standfirst}
            </p>
          ) : null}
          <p className={`mt-3 font-mono text-[0.625rem] uppercase tracking-[0.1em] ${dark ? "text-paper/40" : "text-graphite"}`}>
            {formatDate(article.publishedAt)}
            <span className="mx-2 opacity-50">·</span>
            {article.readingMinutes} min read
          </p>
        </div>
      </Link>
    </article>
  );
}
