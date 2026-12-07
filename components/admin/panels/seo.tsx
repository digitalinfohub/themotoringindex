"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  CharCount,
  InlineNotice,
  Panel,
  SelectField,
  TextAreaField,
  TextField,
  inputClass,
} from "@/components/admin/ui";
import type { SeoSettings } from "@/components/admin/types";
import { articlePath } from "@/components/admin/store";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";
import { formatNumber } from "@/lib/format";
import { Check, Reset } from "@/components/ui/icons";

type Issue = { level: "error" | "warning"; message: string };

function articleIssues(article: {
  title: string;
  slug: string;
  imageAlt: string;
  seoTitle?: string;
  seoDescription?: string;
  standfirst: string;
  body: string;
}): Issue[] {
  const issues: Issue[] = [];
  if (!article.slug) issues.push({ level: "error", message: "Missing URL slug" });
  if (!article.imageAlt.trim()) issues.push({ level: "error", message: "Missing image alt text" });
  if (!article.seoTitle?.trim()) {
    issues.push({ level: "warning", message: "No search title (falls back to headline)" });
  } else if (article.seoTitle.trim().length > 70) {
    issues.push({ level: "warning", message: "Search title is over 70 characters" });
  }
  if (!article.seoDescription?.trim()) {
    issues.push({ level: "warning", message: "No meta description (falls back to standfirst)" });
  } else if (article.seoDescription.trim().length > 170) {
    issues.push({ level: "warning", message: "Meta description is over 170 characters" });
  }
  if (!article.standfirst.trim()) issues.push({ level: "error", message: "Missing standfirst" });
  if (article.body.trim().length < 200) {
    issues.push({ level: "warning", message: "Body is too short for indexing" });
  }
  if (article.title.length > 90) {
    issues.push({ level: "warning", message: "Headline is very long for a card layout" });
  }
  return issues;
}

export function SeoPanel() {
  const { store, updateSettings, notify } = useAdmin();
  const [settings, setSettings] = useState<SeoSettings>(() => ({ ...store.settings.seo }));
  const [saved, setSaved] = useState(true);
  const [issuesOnly, setIssuesOnly] = useState(false);
  const [previewSlug, setPreviewSlug] = useState(store.articles[0]?.slug ?? "");

  const audited = useMemo(
    () =>
      store.articles.map((article) => ({
        article,
        issues: articleIssues(article),
      })),
    [store.articles],
  );

  const allIssues = audited.flatMap((item) => item.issues);
  const errorCount = allIssues.filter((issue) => issue.level === "error").length;
  const warningCount = allIssues.filter((issue) => issue.level === "warning").length;
  const cleanArticles = audited.filter((item) => item.issues.length === 0).length;

  const reviewIssues = useMemo(
    () =>
      store.reviews.filter(
        (review) =>
          !review.imageAlt.trim() ||
          !review.seoTitle?.trim() ||
          !review.seoDescription?.trim(),
      ).length,
    [store.reviews],
  );

  const preview =
    store.articles.find((article) => article.slug === previewSlug) ?? store.articles[0];

  const jsonLd = preview
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: preview.seoTitle || preview.title,
        description: preview.seoDescription || preview.standfirst,
        image: [absoluteUrl(preview.image)],
        datePublished: preview.publishedAt,
        dateModified: preview.adminUpdatedAt,
        articleSection: preview.category,
        inLanguage: "en-GB",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": absoluteUrl(articlePath(preview)),
        },
        author: {
          "@type": "Organization",
          name: "The Motoring Index Editorial Desk",
        },
        publisher: {
          "@type": "NewsMediaOrganization",
          name: site.name,
          url: absoluteUrl("/"),
        },
      }
    : null;

  const saveSettings = () => {
    updateSettings("seo", settings);
    setSaved(true);
    notify("Default SEO settings saved to the local working copy.");
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Articles with issues",
            value: formatNumber(audited.filter((item) => item.issues.length).length),
            note: `${cleanArticles} clean of ${store.articles.length}`,
          },
          { label: "Errors", value: formatNumber(errorCount), note: "Must be fixed before export" },
          { label: "Warnings", value: formatNumber(warningCount), note: "Worth reviewing" },
          {
            label: "Reviews missing SEO",
            value: formatNumber(reviewIssues),
            note: "Alt text, title or description",
          },
        ].map((stat) => (
          <div key={stat.label} className="bg-paper p-4">
            <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-graphite">
              {stat.label}
            </p>
            <p className="mt-2 text-[1.6rem] font-semibold leading-none tabular-nums text-ink">
              {stat.value}
            </p>
            <p className="mt-2 text-[0.6875rem] text-graphite">{stat.note}</p>
          </div>
        ))}
      </div>

      <InlineNotice tone="info" title="Metadata is generated by the page templates">
        Every public page builds its canonical, Open Graph and JSON-LD tags from the article,
        category and site settings. These checks are a pre-flight list, not a replacement for
        testing a built page. Review schema must always reflect the stated basis of the review.
      </InlineNotice>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="Site defaults">
          <div className="space-y-4">
            <div>
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <label htmlFor="seo-default-title" className="text-xs font-semibold text-ink">
                  Default title
                </label>
                <CharCount value={settings.defaultTitle} ideal={60} max={70} />
              </div>
              <input
                id="seo-default-title"
                value={settings.defaultTitle}
                onChange={(event) => {
                  setSettings((previous) => ({
                    ...previous,
                    defaultTitle: event.target.value,
                  }));
                  setSaved(false);
                }}
                className={inputClass}
              />
            </div>
            <TextAreaField
              id="seo-default-description"
              label="Default description"
              value={settings.defaultDescription}
              onChange={(value) => {
                setSettings((previous) => ({
                  ...previous,
                  defaultDescription: value,
                }));
                setSaved(false);
              }}
              rows={4}
              hint={`${settings.defaultDescription.length}/170 characters`}
            />
            <div className="flex justify-between gap-2 border-t border-line pt-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSettings({ ...store.settings.seo });
                  setSaved(true);
                }}
              >
                <Reset className="h-3.5 w-3.5" /> Discard
              </Button>
              <Button variant="primary" size="sm" onClick={saveSettings} disabled={saved}>
                <Check className="h-4 w-4" /> {saved ? "Saved" : "Save defaults"}
              </Button>
            </div>
            <div className="border border-line bg-white p-3">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-graphite">
                Title template
              </p>
              <p className="mt-1 text-[0.8125rem] text-ink">%s — The Motoring Index</p>
              <p className="mt-1 text-[0.6875rem] leading-relaxed text-graphite">
                Article, review and tool pages supply their own title; the site template appends the
                brand. Canonicals come from the production origin, not the current host.
              </p>
            </div>
          </div>
        </Panel>

        <Panel title="Article audit" description="Content and metadata quality across the working copy.">
          <div className="mb-3 flex items-center justify-between gap-3">
            <label className="flex items-center gap-2 text-xs text-ink">
              <input
                type="checkbox"
                checked={issuesOnly}
                onChange={(event) => setIssuesOnly(event.target.checked)}
                className="h-4 w-4 accent-[#C2462B]"
              />
              Show only articles with issues
            </label>
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
              {formatNumber(audited.filter((item) => !issuesOnly || item.issues.length).length)}{" "}
              shown
            </p>
          </div>
          <div className="max-h-[420px] overflow-y-auto border border-line">
            <ul className="divide-y divide-line">
              {audited
                .filter((item) => !issuesOnly || item.issues.length)
                .map(({ article, issues }) => (
                  <li key={article.id} className="bg-white p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate text-[0.8125rem] font-medium text-ink">
                          {article.title || "Untitled draft"}
                        </p>
                        <p className="truncate font-mono text-[0.5625rem] text-graphite">
                          {articlePath(article)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 border px-1.5 py-0.5 font-mono text-[0.5rem] uppercase tracking-[0.08em] ${
                          issues.some((issue) => issue.level === "error")
                            ? "border-accent/30 bg-accent/[0.06] text-accent-deep"
                            : issues.length
                              ? "border-[#8A5A12]/25 bg-[#8A5A12]/[0.06] text-[#7A4D0A]"
                              : "border-[#1F4D3A]/25 bg-[#1F4D3A]/[0.06] text-[#1F4D3A]"
                        }`}
                      >
                        {issues.length ? `${issues.length} issue${issues.length === 1 ? "" : "s"}` : "Clean"}
                      </span>
                    </div>
                    {issues.length ? (
                      <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
                        {issues.map((issue) => (
                          <li
                            key={issue.message}
                            className={`text-[0.625rem] ${
                              issue.level === "error" ? "text-accent-deep" : "text-graphite"
                            }`}
                          >
                            {issue.level === "error" ? "●" : "○"} {issue.message}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                ))}
            </ul>
          </div>
        </Panel>
      </div>

      <Panel title="Structured data preview" description="A representative Article schema built from the selected article. Review pages also emit Review schema with the stated basis.">
        <SelectField
          id="seo-preview-article"
          label="Article"
          value={preview?.slug ?? ""}
          onChange={setPreviewSlug}
          options={store.articles.map((article) => ({
            value: article.slug,
            label: article.title || "Untitled",
          }))}
        />
        <pre className="mt-3 max-h-[360px] overflow-auto border border-line bg-white p-3 font-mono text-[0.6875rem] leading-relaxed text-graphite">
          {jsonLd ? JSON.stringify(jsonLd, null, 2) : "No article selected."}
        </pre>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              if (jsonLd) {
                navigator.clipboard
                  .writeText(JSON.stringify(jsonLd, null, 2))
                  .then(() => notify("JSON-LD copied."))
                  .catch(() => notify("Copy failed.", "error"));
              }
            }}
            disabled={!jsonLd}
          >
            Copy JSON-LD
          </Button>
          <Link
            href={preview ? articlePath(preview) : "/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border border-ink/25 bg-white px-3.5 py-2 text-[0.8125rem] font-medium text-ink transition-colors hover:border-ink hover:bg-paper"
          >
            Open public page
          </Link>
        </div>
      </Panel>
    </div>
  );
}
