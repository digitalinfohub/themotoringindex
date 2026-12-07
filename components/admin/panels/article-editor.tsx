"use client";

import { useEffect, useMemo, useState } from "react";
import { Markdown } from "@/components/editorial/markdown";
import { withBasePath } from "@/lib/paths";
import {
  Button,
  CharCount,
  FormSection,
  InlineNotice,
  Panel,
  SelectField,
  StatusBadge,
  TextAreaField,
  TextField,
  Toggle,
  inputClass,
} from "@/components/admin/ui";
import type {
  AdminArticle,
  ArticleStatus,
} from "@/components/admin/types";
import { ARTICLE_STATUSES, SCORE_FIELDS } from "@/components/admin/types";
import {
  articlePath,
  formatDay,
  type FieldErrors,
} from "@/components/admin/store";
import { authors } from "@/lib/content/taxonomy";
import { site } from "@/lib/site";
import { ArrowRight, Check, Close, Plus, Reset } from "@/components/ui/icons";

const IMAGE_LIBRARY = [
  "/img/hero.jpg",
  "/img/ev-charging.jpg",
  "/img/home-charging.jpg",
  "/img/cabin.jpg",
  "/img/dealership.jpg",
  "/img/family-suv.jpg",
  "/img/performance.jpg",
  "/img/workshop.jpg",
  "/img/city.jpg",
  "/img/key-handover.jpg",
  "/img/first-car.jpg",
  "/img/finance-desk.jpg",
];

const focusField = (field: string) => {
  const element = document.getElementById(`article-field-${field}`);
  if (element instanceof HTMLElement) {
    element.focus();
    element.scrollIntoView({ behavior: "smooth", block: "center" });
  }
};

export type ArticleExtras = {
  tagsRaw: string;
  takeawaysRaw: string;
  relatedRaw: string;
};

export function ArticleEditor({
  article,
  categories,
  allSlugs,
  errors,
  dirty,
  saving,
  extras,
  onExtrasChange,
  onUpdate,
  onSave,
  onCancel,
  onDuplicate,
  onDelete,
  onCopyTs,
  onDownloadTs,
  onSlugTouch,
  onReadingTime,
  deleting,
  onConfirmDelete,
}: {
  article: AdminArticle;
  categories: { id: string; label: string }[];
  allSlugs: string[];
  errors: FieldErrors;
  dirty: boolean;
  saving: boolean;
  extras: ArticleExtras;
  onExtrasChange: (patch: Partial<ArticleExtras>) => void;
  onUpdate: (patch: Partial<AdminArticle>) => void;
  onSave: (status?: ArticleStatus) => void;
  onCancel: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onCopyTs: () => void;
  onDownloadTs: () => void;
  onSlugTouch: () => void;
  onReadingTime: () => void;
  deleting: boolean;
  onConfirmDelete: (value: boolean) => void;
}) {
  const [mode, setMode] = useState<"write" | "preview">("write");
  const [sourcesOpen, setSourcesOpen] = useState(Boolean(article.sources?.length));

  useEffect(() => {
    if (errors.body) setMode("write");
  }, [errors.body]);

  const words = useMemo(
    () => (article.body.trim() ? article.body.trim().split(/\s+/).length : 0),
    [article.body],
  );
  const wordCount = `${words.toLocaleString("en-GB")} words`;
  const errorEntries = Object.entries(errors);
  const unknownRelated = extras.relatedRaw
    .split(",")
    .map((slug) => slug.trim())
    .filter(Boolean)
    .filter((slug) => !allSlugs.includes(slug));

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            ← All articles
          </Button>
          <span className="hidden h-4 w-px bg-line sm:block" aria-hidden />
          <StatusBadge status={article.status} />
          <span
            className={`font-mono text-[0.5625rem] uppercase tracking-[0.1em] ${
              dirty ? "text-[#7A4D0A]" : "text-graphite"
            }`}
          >
            {dirty ? "Unsaved changes" : "All changes saved locally"}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="secondary" onClick={onDuplicate}>
            Duplicate
          </Button>
          <Button
            size="sm"
            variant="danger"
            onClick={() => onConfirmDelete(true)}
          >
            Delete
          </Button>
        </div>
      </div>

      {errorEntries.length ? (
        <div className="mb-4" role="alert">
          <InlineNotice
            tone="error"
            title={`${errorEntries.length} ${errorEntries.length === 1 ? "field needs" : "fields need"} attention before this can be published`}
          >
            <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {errorEntries.map(([field, message]) => (
                <li key={field}>
                  <button
                    type="button"
                    onClick={() => focusField(field)}
                    className="underline decoration-accent/40 underline-offset-2 hover:text-accent"
                  >
                    {message}
                  </button>
                </li>
              ))}
            </ul>
          </InlineNotice>
        </div>
      ) : null}

      {deleting ? (
        <div className="mb-4">
          <InlineNotice
            tone="error"
            title="Delete this article from the working copy?"
          >
            <p>
              This cannot be undone unless you have exported a bundle. The published content in
              the project is not affected.
            </p>
            <div className="mt-2 flex gap-2">
              <Button size="sm" variant="danger" onClick={onDelete}>
                Delete article
              </Button>
              <Button size="sm" variant="secondary" onClick={() => onConfirmDelete(false)}>
                Keep article
              </Button>
            </div>
          </InlineNotice>
        </div>
      ) : null}

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-5">
          <Panel title="Headline and summary">
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="article-field-title"
                  className="mb-1.5 block text-xs font-semibold text-ink"
                >
                  Headline <span className="text-accent">*</span>
                </label>
                <input
                  id="article-field-title"
                  value={article.title}
                  onChange={(event) =>
                    onUpdate({
                      title: event.target.value,
                      ...(article.slug && article.slug !== "" ? {} : {}),
                    })
                  }
                  placeholder="Write the headline as it should appear on the site"
                  aria-invalid={Boolean(errors.title)}
                  aria-describedby={errors.title ? "article-field-title-error" : undefined}
                  className="w-full border border-ink/20 bg-white px-3 py-2.5 text-[1.15rem] font-semibold text-ink placeholder:font-normal placeholder:text-graphite/40 focus:border-accent focus:outline-none"
                />
                {errors.title ? (
                  <p id="article-field-title-error" className="mt-1.5 text-xs text-accent-deep">
                    {errors.title}
                  </p>
                ) : null}
                <p className="mt-1.5 text-[0.6875rem] text-graphite">
                  {article.title.length} characters · aim for under 90 for card layouts.
                </p>
              </div>
              <TextAreaField
                id="article-field-standfirst"
                label="Standfirst"
                required
                value={article.standfirst}
                onChange={(value) => onUpdate({ standfirst: value })}
                rows={3}
                hint="Used on cards, search and social"
                error={errors.standfirst}
                placeholder="Two sentences that tell a reader exactly what the piece argues."
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <SelectField
                  id="article-field-category"
                  label="Category"
                  required
                  value={article.category}
                  onChange={(value) =>
                    onUpdate({ category: value as AdminArticle["category"] })
                  }
                  options={categories.map((category) => ({
                    value: category.id,
                    label: category.label,
                  }))}
                  error={errors.category}
                />
                <SelectField
                  id="article-field-section"
                  label="Section (URL)"
                  required
                  value={article.section}
                  onChange={(value) =>
                    onUpdate({ section: value as AdminArticle["section"] })
                  }
                  options={[
                    { value: "guides", label: "Guides — /guides/…" },
                    { value: "news", label: "News — /news/…" },
                  ]}
                  error={errors.section}
                />
              </div>
            </div>
          </Panel>

          <Panel
            title="Article body"
            description="Markdown. Headings, lists, tables, links and blockquotes are supported."
            actions={
              <div className="inline-flex border border-ink/20" role="group" aria-label="Editor mode">
                <button
                  type="button"
                  onClick={() => setMode("write")}
                  aria-pressed={mode === "write"}
                  className={`px-2.5 py-1 text-[0.6875rem] ${
                    mode === "write" ? "bg-ink text-paper" : "bg-white text-graphite"
                  }`}
                >
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setMode("preview")}
                  aria-pressed={mode === "preview"}
                  className={`border-l border-ink/20 px-2.5 py-1 text-[0.6875rem] ${
                    mode === "preview" ? "bg-ink text-paper" : "bg-white text-graphite"
                  }`}
                >
                  Preview
                </button>
              </div>
            }
            bodyClassName="p-0"
          >
            {mode === "write" ? (
              <div>
                <label htmlFor="article-field-body" className="sr-only">
                  Article body in Markdown
                </label>
                <textarea
                  id="article-field-body"
                  value={article.body}
                  onChange={(event) => onUpdate({ body: event.target.value })}
                  rows={22}
                  placeholder={"Open with the argument. Use ## headings to break the piece up.\n\n## A section heading\n\nA paragraph, with an [internal link](/guides/buying-a-car) where useful."}
                  aria-invalid={Boolean(errors.body)}
                  aria-describedby={errors.body ? "article-field-body-error" : undefined}
                  spellCheck
                  className="w-full resize-y border-0 bg-white px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-ink placeholder:text-graphite/40 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent/30"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper-deep/30 px-4 py-2">
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
                    {wordCount} · {article.readingMinutes} min read
                  </p>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={onReadingTime}
                      className="text-[0.6875rem] text-graphite underline decoration-line underline-offset-4 hover:text-accent"
                    >
                      Estimate reading time
                    </button>
                    <span className="font-mono text-[0.5625rem] text-graphite">Markdown</span>
                  </div>
                </div>
                {errors.body ? (
                  <p id="article-field-body-error" className="px-4 py-2 text-xs text-accent-deep">
                    {errors.body}
                  </p>
                ) : null}
              </div>
            ) : (
              <div className="max-h-[640px] overflow-y-auto bg-white px-5 py-5">
                {article.body.trim() ? (
                  <Markdown content={article.body} className="max-w-none text-[0.9375rem]" />
                ) : (
                  <p className="text-sm text-graphite">
                    Nothing to preview yet. Switch to Write and add the body.
                  </p>
                )}
              </div>
            )}
          </Panel>

          <Panel title="Key points and tagging">
            <div className="space-y-4">
              <TextAreaField
                id="article-field-takeaways"
                label="Key takeaways"
                value={extras.takeawaysRaw}
                onChange={(value) => onExtrasChange({ takeawaysRaw: value })}
                rows={4}
                hint="One sentence per line"
                placeholder={"Most buyers should start with a hybrid.\nCharging at home changes the maths.\nCheck the exact trim's insurance group."}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="article-field-tags"
                  label="Tags"
                  value={extras.tagsRaw}
                  onChange={(value) => onExtrasChange({ tagsRaw: value })}
                  hint="Comma separated"
                  placeholder="electric, charging, buying advice"
                />
                <TextField
                  id="article-field-related"
                  label="Related article slugs"
                  value={extras.relatedRaw}
                  onChange={(value) => onExtrasChange({ relatedRaw: value })}
                  hint="Comma separated"
                  placeholder="how-to-buy-a-used-car-safely"
                />
              </div>
              {unknownRelated.length ? (
                <p className="text-[0.6875rem] leading-relaxed text-[#7A4D0A]">
                  Not found in this working copy: {unknownRelated.join(", ")}. The public site
                  will ignore unknown slugs.
                </p>
              ) : null}
              <TextAreaField
                id="article-field-disclaimer"
                label="Disclaimer"
                value={article.disclaimer ?? ""}
                onChange={(value) => onUpdate({ disclaimer: value || undefined })}
                rows={2}
                hint="Optional"
                placeholder="General information, not financial advice."
              />
            </div>
          </Panel>

          <Panel
            title="Sources"
            description="Link to the primary documents behind any figures or claims."
            actions={
              <Button
                size="sm"
                variant="secondary"
                onClick={() => {
                  setSourcesOpen(true);
                  onUpdate({
                    sources: [...(article.sources ?? []), { label: "", url: "" }],
                  });
                }}
              >
                <Plus className="h-3.5 w-3.5" /> Add source
              </Button>
            }
          >
            {article.sources?.length ? (
              <div className="space-y-3">
                {article.sources.map((source, index) => (
                  <div
                    key={`${index}-${source.label}`}
                    className="grid gap-2 border border-line bg-white p-3 sm:grid-cols-[1fr_1.2fr_auto] sm:items-end"
                  >
                    <div>
                      <label
                        htmlFor={`source-label-${index}`}
                        className="mb-1 block text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-graphite"
                      >
                        Label
                      </label>
                      <input
                        id={`source-label-${index}`}
                        value={source.label}
                        onChange={(event) =>
                          onUpdate({
                            sources: (article.sources ?? []).map((item, itemIndex) =>
                              itemIndex === index
                                ? { ...item, label: event.target.value }
                                : item,
                            ),
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor={`source-url-${index}`}
                        className="mb-1 block text-[0.625rem] font-semibold uppercase tracking-[0.06em] text-graphite"
                      >
                        URL
                      </label>
                      <input
                        id={`source-url-${index}`}
                        value={source.url ?? ""}
                        onChange={(event) =>
                          onUpdate({
                            sources: (article.sources ?? []).map((item, itemIndex) =>
                              itemIndex === index
                                ? { ...item, url: event.target.value || undefined }
                                : item,
                            ),
                          })
                        }
                        placeholder="https://www.gov.uk/…"
                        className={inputClass}
                      />
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        onUpdate({
                          sources: (article.sources ?? []).filter(
                            (_, itemIndex) => itemIndex !== index,
                          ),
                        })
                      }
                    >
                      Remove
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-graphite">
                No sources added. For news and finance pieces, add the primary document rather
                than a secondary article.
              </p>
            )}
          </Panel>
        </div>

        <div className="space-y-5 lg:sticky lg:top-[64px] lg:self-start">
          <Panel title="Publishing">
            <div className="space-y-3">
              <SelectField
                id="article-field-status"
                label="Status"
                value={article.status}
                onChange={(value) => onUpdate({ status: value as ArticleStatus })}
                options={ARTICLE_STATUSES.map((status) => ({
                  value: status,
                  label: status,
                }))}
                hint="Local only"
              />
              {article.status === "Scheduled" ? (
                <TextField
                  id="article-field-scheduledFor"
                  label="Publish at"
                  type="datetime-local"
                  value={article.scheduledFor ?? ""}
                  onChange={(value) => onUpdate({ scheduledFor: value || undefined })}
                  error={errors.scheduledFor}
                  hint="Does not fire automatically"
                />
              ) : null}
              <div className="space-y-2 border-t border-line pt-3">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => onSave(article.status)}
                  disabled={saving}
                >
                  {saving ? "Saving…" : "Save changes"}
                </Button>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="secondary"
                    onClick={() => onSave("Draft")}
                    disabled={saving}
                  >
                    Save as draft
                  </Button>
                  <Button
                    variant="accent"
                    onClick={() => onSave("Published")}
                    disabled={saving}
                  >
                    Publish now
                  </Button>
                </div>
              </div>
              <p className="text-[0.6875rem] leading-relaxed text-graphite">
                Publishing here only changes the status in this browser. It does not deploy or
                update the live site. Scheduled articles do not publish themselves.
              </p>
            </div>
          </Panel>

          <Panel title="Metadata">
            <div className="space-y-3">
              <TextField
                id="article-field-slug"
                label="URL slug"
                required
                value={article.slug}
                onChange={(value) => {
                  onSlugTouch();
                  onUpdate({ slug: value });
                }}
                mono
                error={errors.slug}
                hint="Lowercase and hyphens"
              />
              <p className="-mt-1 break-all font-mono text-[0.5625rem] text-graphite">
                {site.url.replace("https://", "")}
                {withBasePath(article.slug ? articlePath(article) : "/…")}
              </p>
              <SelectField
                id="article-field-author"
                label="Byline"
                required
                value={article.author}
                onChange={(value) => onUpdate({ author: value })}
                options={authors.map((author) => ({
                  value: author.id,
                  label: author.name,
                }))}
                error={errors.author}
              />
              <div className="grid grid-cols-2 gap-3">
                <TextField
                  id="article-field-publishedAt"
                  label="Published"
                  type="date"
                  required
                  value={article.publishedAt}
                  onChange={(value) => onUpdate({ publishedAt: value })}
                  error={errors.publishedAt}
                />
                <TextField
                  id="article-field-readingMinutes"
                  label="Read time (minutes)"
                  type="number"
                  value={String(article.readingMinutes)}
                  onChange={(value) =>
                    onUpdate({ readingMinutes: Number(value) || 0 })
                  }
                  hint="Minutes"
                  error={errors.readingMinutes}
                />
              </div>
              <div className="border-t border-line pt-3">
                <Toggle
                  label="Featured"
                  description="Eligible for the homepage and section features."
                  checked={Boolean(article.featured)}
                  onChange={(checked) => onUpdate({ featured: checked })}
                />
                <div className="mt-3">
                  <Toggle
                    label="Lead candidate"
                    description="The actual lead story is chosen in the Homepage tab."
                    checked={Boolean(article.lead)}
                    onChange={(checked) => onUpdate({ lead: checked })}
                  />
                </div>
              </div>
            </div>
          </Panel>

          <Panel title="Image">
            <div className="space-y-3">
              <div className="border border-line bg-white p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(article.image)}
                  alt={article.imageAlt || "Selected image preview"}
                  className="h-32 w-full object-cover"
                />
              </div>
              <SelectField
                id="article-field-image-library"
                label="Image library"
                value={IMAGE_LIBRARY.includes(article.image) ? article.image : ""}
                onChange={(value) => value && onUpdate({ image: value })}
                options={[
                  { value: "", label: "Keep current path" },
                  ...IMAGE_LIBRARY.map((path) => ({ value: path, label: path })),
                ]}
              />
              <TextField
                id="article-field-image"
                label="Image path"
                required
                value={article.image}
                onChange={(value) => onUpdate({ image: value })}
                mono
                error={errors.image}
              />
              <TextAreaField
                id="article-field-imageAlt"
                label="Alt text"
                required
                value={article.imageAlt}
                onChange={(value) => onUpdate({ imageAlt: value })}
                rows={2}
                error={errors.imageAlt}
                hint="Describe what is visible; do not repeat the caption"
              />
              <TextField
                id="article-field-imageCredit"
                label="Image credit"
                value={article.imageCredit ?? ""}
                onChange={(value) => onUpdate({ imageCredit: value || undefined })}
                hint="Illustrative photography"
              />
            </div>
          </Panel>

          <Panel title="SEO">
            <div className="space-y-3">
              <div>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <label htmlFor="article-field-seoTitle" className="text-xs font-semibold text-ink">
                    Search title
                  </label>
                  <CharCount value={article.seoTitle ?? ""} ideal={60} max={70} />
                </div>
                <input
                  id="article-field-seoTitle"
                  value={article.seoTitle ?? ""}
                  onChange={(event) => onUpdate({ seoTitle: event.target.value })}
                  placeholder={article.title}
                  className={inputClass}
                />
              </div>
              <div>
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="article-field-seoDescription"
                    className="text-xs font-semibold text-ink"
                  >
                    Meta description
                  </label>
                  <CharCount value={article.seoDescription ?? ""} ideal={155} max={170} />
                </div>
                <textarea
                  id="article-field-seoDescription"
                  value={article.seoDescription ?? ""}
                  onChange={(event) => onUpdate({ seoDescription: event.target.value })}
                  placeholder={article.standfirst}
                  rows={3}
                  className={inputClass}
                />
              </div>
              <div className="border border-line bg-white p-3">
                <p className="mb-2 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-graphite">
                  Search preview
                </p>
                <p className="truncate text-[0.8125rem] text-[#1a0dab]">
                  {article.seoTitle || article.title || "Untitled article"}
                </p>
                <p className="mt-0.5 truncate text-[0.625rem] text-[#006621]">
                  {site.url.replace("https://", "")}
                  {withBasePath(article.slug ? articlePath(article) : "/…")}
                </p>
                <p className="mt-1 line-clamp-2 text-[0.6875rem] leading-snug text-graphite">
                  {article.seoDescription || article.standfirst || "No description yet."}
                </p>
              </div>
            </div>
          </Panel>

          <Panel title="Export to the content pipeline">
            <p className="text-[0.6875rem] leading-relaxed text-graphite">
              Exports the current editor state, not the last save. Add the file to the content
              folder, then rebuild the content index.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="secondary" size="sm" onClick={onCopyTs}>
                <Check className="h-3.5 w-3.5" /> Copy TS
              </Button>
              <Button variant="primary" size="sm" onClick={onDownloadTs}>
                Download .ts
              </Button>
            </div>
            <p className="mt-2 break-all font-mono text-[0.5rem] text-graphite">
              content/{article.section === "news" ? "articles" : "articles"}/
              {article.slug || "slug"}.ts
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}

export { SCORE_FIELDS };
