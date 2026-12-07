"use client";

import { useEffect, useMemo, useState } from "react";
import { useAdmin } from "@/components/admin/context";
import { ArticleEditor, type ArticleExtras } from "@/components/admin/panels/article-editor";
import {
  Button,
  EmptyState,
  InlineNotice,
  Panel,
  SearchInput,
  SelectField,
  StatusBadge,
} from "@/components/admin/ui";
import {
  articleToTypeScript,
  createBlankArticle,
  downloadFile,
  formatDay,
  slugify,
  validateArticle,
  type FieldErrors,
} from "@/components/admin/store";
import type {
  AdminArticle,
  ArticleStatus,
} from "@/components/admin/types";
import { ARTICLE_STATUSES } from "@/components/admin/types";
import { formatNumber } from "@/lib/format";
import { ArrowRight, Plus } from "@/components/ui/icons";

const emptyExtras: ArticleExtras = {
  tagsRaw: "",
  takeawaysRaw: "",
  relatedRaw: "",
};

const splitList = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const splitLines = (value: string) =>
  value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

export function ArticlesPanel() {
  const {
    store,
    focusedArticleId,
    clearFocusedArticle,
    addArticle,
    updateArticle,
    removeArticle,
    notify,
    copyText,
    setTab,
  } = useAdmin();

  const [draft, setDraft] = useState<AdminArticle | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [extras, setExtras] = useState<ArticleExtras>(emptyExtras);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [slugTouched, setSlugTouched] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const openEditor = (article: AdminArticle, fresh = false) => {
    setDraft(JSON.parse(JSON.stringify(article)) as AdminArticle);
    setExtras({
      tagsRaw: article.tags.join(", "),
      takeawaysRaw: (article.takeaways ?? []).join("\n"),
      relatedRaw: (article.related ?? []).join(", "),
    });
    setErrors({});
    setDirty(fresh);
    setDeleting(false);
    setSlugTouched(Boolean(article.slug));
    setIsNew(fresh);
  };

  /* Open an article requested from the overview panel. */
  useEffect(() => {
    if (!focusedArticleId) return;
    const article = store.articles.find((item) => item.id === focusedArticleId);
    if (article) openEditor(article, !article.title.trim());
    clearFocusedArticle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focusedArticleId]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...store.articles]
      .sort(
        (a, b) =>
          new Date(b.adminUpdatedAt).getTime() - new Date(a.adminUpdatedAt).getTime(),
      )
      .filter(
        (article) =>
          (!query ||
            article.title.toLowerCase().includes(query) ||
            article.slug.toLowerCase().includes(query) ||
            article.standfirst.toLowerCase().includes(query)) &&
          (statusFilter === "All" || article.status === statusFilter) &&
          (categoryFilter === "All" || article.category === categoryFilter),
      );
  }, [store.articles, search, statusFilter, categoryFilter]);

  const applyExtras = (article: AdminArticle): AdminArticle => ({
    ...article,
    tags: splitList(extras.tagsRaw),
    takeaways: splitLines(extras.takeawaysRaw),
    related: splitList(extras.relatedRaw),
  });

  const updateDraft = (patch: Partial<AdminArticle>) => {
    setDraft((previous) => {
      if (!previous) return previous;
      const next = { ...previous, ...patch };
      if (!slugTouched && patch.title !== undefined) {
        next.slug = slugify(patch.title);
      }
      return next;
    });
    setDirty(true);
  };

  const startNew = () => {
    const article = createBlankArticle();
    setDraft(article);
    setExtras(emptyExtras);
    setErrors({});
    setDirty(true);
    setDeleting(false);
    setSlugTouched(false);
    setIsNew(true);
  };

  const save = (statusOverride?: ArticleStatus) => {
    if (!draft) return;
    setSaving(true);
    const candidate = applyExtras({
      ...draft,
      status: statusOverride ?? draft.status,
    });
    const nextErrors = validateArticle(candidate, store.articles);
    if (Object.keys(nextErrors).length) {
      setDraft(candidate);
      setErrors(nextErrors);
      setSaving(false);
      notify("Check the highlighted fields before saving.", "error");
      return;
    }
    if (isNew) {
      addArticle(candidate);
      setIsNew(false);
      notify(`“${candidate.title}” saved as ${candidate.status.toLowerCase()} in this browser.`);
    } else {
      updateArticle(candidate);
      notify(`“${candidate.title}” saved to the local working copy.`);
    }
    setDraft(candidate);
    setErrors({});
    setDirty(false);
    setSaving(false);
  };

  const duplicate = () => {
    if (!draft) return;
    const copy = applyExtras({
      ...draft,
      id: createBlankArticle().id,
      slug: `${draft.slug || "untitled"}-copy`,
      title: `${draft.title} (copy)`,
      status: "Draft" as ArticleStatus,
      lead: false,
      featured: false,
      adminUpdatedAt: new Date().toISOString(),
    });
    addArticle(copy);
    openEditor(copy);
    notify("Duplicated as a draft.");
  };

  const deleteArticle = () => {
    if (!draft) return;
    removeArticle(draft.id);
    setDraft(null);
    setIsNew(false);
    setDeleting(false);
    notify("Article removed from the local working copy.", "info");
  };

  const copyTs = async () => {
    if (!draft) return;
    await copyText(articleToTypeScript(applyExtras(draft)), "Article copied as TypeScript.");
  };

  const downloadTs = () => {
    if (!draft) return;
    downloadFile(
      `${draft.slug || "draft"}.ts`,
      articleToTypeScript(applyExtras(draft)),
      "text/typescript",
    );
    notify(`Downloaded ${draft.slug || "draft"}.ts.`);
  };

  if (draft) {
    return (
      <ArticleEditor
        article={draft}
        categories={store.settings.categories.map((category) => ({
          id: category.id,
          label: category.label,
        }))}
        allSlugs={store.articles.filter((item) => item.id !== draft.id).map((item) => item.slug)}
        errors={errors}
        dirty={dirty}
        saving={saving}
        extras={extras}
        onExtrasChange={(patch) => {
          setExtras((previous) => ({ ...previous, ...patch }));
          setDirty(true);
        }}
        onUpdate={updateDraft}
        onSave={save}
        onCancel={() => {
          setDraft(null);
          setErrors({});
          setDirty(false);
        }}
        onDuplicate={duplicate}
        onDelete={deleteArticle}
        onCopyTs={copyTs}
        onDownloadTs={downloadTs}
        onSlugTouch={() => setSlugTouched(true)}
        onReadingTime={() => {
          const words = draft.body.trim() ? draft.body.trim().split(/\s+/).length : 0;
          updateDraft({ readingMinutes: Math.max(1, Math.round(words / 220)) });
        }}
        deleting={deleting}
        onConfirmDelete={setDeleting}
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-graphite">
            {formatNumber(store.articles.length)} articles in the working copy.{" "}
            <span className="font-medium text-ink">
              {store.articles.filter((article) => article.status === "Draft").length} drafts
            </span>{" "}
            and{" "}
            <span className="font-medium text-ink">
              {store.articles.filter((article) => article.status === "Published").length}{" "}
              published
            </span>{" "}
            locally.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={startNew}>
            <Plus className="h-4 w-4" /> New article
          </Button>
          <Button variant="secondary" onClick={() => setTab("seo")}>
            SEO audit
          </Button>
        </div>
      </div>

      <Panel bodyClassName="p-3">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <SearchInput
            value={search}
            onChange={setSearch}
            label="Search articles"
            placeholder="Search by headline, slug or standfirst"
          />
          <SelectField
            id="articles-status-filter"
            label="Status"
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { value: "All", label: "All statuses" },
              ...ARTICLE_STATUSES.map((status) => ({ value: status, label: status })),
            ]}
          />
          <SelectField
            id="articles-category-filter"
            label="Category"
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { value: "All", label: "All categories" },
              ...store.settings.categories.map((category) => ({
                value: category.id,
                label: category.label,
              })),
            ]}
          />
        </div>
      </Panel>

      {filtered.length ? (
        <div className="overflow-x-auto border border-line bg-paper">
          <table className="w-full min-w-[760px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {["Headline", "Category", "Status", "Published", "Updated", ""].map((heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-3 py-2.5 font-mono text-[0.5rem] font-normal uppercase tracking-[0.12em] text-graphite"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((article) => (
                <tr key={article.id} className="border-b border-line last:border-b-0 hover:bg-white/60">
                  <td className="max-w-[340px] px-3 py-3">
                    <button
                      type="button"
                      onClick={() => openEditor(article)}
                      className="block w-full text-left"
                    >
                      <span className="block truncate text-[0.8125rem] font-medium text-ink">
                        {article.title || "Untitled draft"}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[0.5625rem] text-graphite">
                        {article.slug ? `${article.section === "news" ? "/news/" : "/guides/"}${article.slug}` : "No slug yet"}
                      </span>
                    </button>
                  </td>
                  <td className="px-3 py-3 text-[0.6875rem] text-graphite">
                    {store.settings.categories.find((category) => category.id === article.category)
                      ?.label ?? article.category}
                  </td>
                  <td className="px-3 py-3">
                    <StatusBadge status={article.status} />
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-[0.6875rem] text-graphite">
                    {formatDay(article.publishedAt)}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-[0.6875rem] text-graphite">
                    {formatDay(article.adminUpdatedAt)}
                  </td>
                  <td className="px-3 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => openEditor(article)}
                      className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
                    >
                      Edit <ArrowRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="No articles match those filters"
          description="Try a different search, status or category — or start a new draft. Nothing here is published to the live site."
          action={
            <Button variant="primary" onClick={startNew}>
              <Plus className="h-4 w-4" /> New article
            </Button>
          }
        />
      )}

      <InlineNotice tone="info" title="How an article reaches the site">
        Saving here stores the draft in this browser only. Use the editor&apos;s &quot;Download
        .ts&quot; export, add the file to <code className="font-mono">content/articles</code>, run{" "}
        <code className="font-mono">npm run content:index</code> and rebuild. Exporting one
        article is the publishing handover; nothing is sent to a server from this desk.
      </InlineNotice>
    </div>
  );
}
