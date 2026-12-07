"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  InlineNotice,
  Panel,
  SelectField,
  StatusBadge,
} from "@/components/admin/ui";
import {
  articlePath,
  articleToTypeScript,
  createBlankArticle,
  downloadFile,
  formatDateTime,
} from "@/components/admin/store";
import type { AdminArticle } from "@/components/admin/types";
import { ArrowRight, ArrowUpRight, Check, Plus } from "@/components/ui/icons";
import { formatCurrency, formatNumber } from "@/lib/format";
import { tools } from "@/lib/site";

const STEPS = [
  {
    title: "Draft here",
    body: "Write, edit and schedule. Every change is stored in this browser only.",
  },
  {
    title: "Export the article",
    body: "Copy or download one article as a typed TypeScript module.",
  },
  {
    title: "Add it to the content folder",
    body: "Save the file in content/articles or content/reviews using its slug.",
  },
  {
    title: "Rebuild the site",
    body: "Run npm run content:index, then rebuild. The export is the handover.",
  },
];

export function OverviewPanel() {
  const {
    store,
    setTab,
    openArticle,
    addArticle,
    exportStore,
    requestImport,
    copyText,
    notify,
  } = useAdmin();
  const [transferSlug, setTransferSlug] = useState(store.articles[0]?.slug ?? "");

  const counts = useMemo(() => {
    const published = store.articles.filter((article) => article.status === "Published");
    return {
      total: store.articles.length,
      published: published.length,
      drafts: store.articles.filter((article) => article.status === "Draft").length,
      scheduled: store.articles.filter((article) => article.status === "Scheduled").length,
      reviews: store.reviews.length,
      vehicles: store.vehicles.length,
    };
  }, [store]);

  const recent = useMemo(
    () =>
      [...store.articles]
        .sort(
          (a, b) =>
            new Date(b.adminUpdatedAt).getTime() - new Date(a.adminUpdatedAt).getTime(),
        )
        .slice(0, 6),
    [store.articles],
  );

  const scheduled = useMemo(
    () =>
      store.articles
        .filter((article) => article.status === "Scheduled")
        .sort(
          (a, b) =>
            new Date(a.scheduledFor ?? a.publishedAt).getTime() -
            new Date(b.scheduledFor ?? b.publishedAt).getTime(),
        ),
    [store.articles],
  );

  const categoryCounts = useMemo(() => {
    const map = new Map<AdminArticle["category"], number>();
    for (const article of store.articles) {
      map.set(article.category, (map.get(article.category) ?? 0) + 1);
    }
    return [...map.entries()].sort((a, b) => b[1] - a[1]);
  }, [store.articles]);

  const categoryLabels = useMemo(
    () =>
      new Map(store.settings.categories.map((category) => [category.id, category.label])),
    [store.settings.categories],
  );

  const maxCategory = Math.max(1, ...categoryCounts.map(([, count]) => count));

  const lead = store.articles.find(
    (article) => article.slug === store.settings.homepage.leadSlug,
  );
  const selectedReviews = store.settings.homepage.reviewSlugs.filter((slug) =>
    store.reviews.some((review) => review.slug === slug),
  ).length;
  const selectedTools = store.settings.homepage.toolSlugs.filter((slug) =>
    tools.some((tool) => tool.slug === slug),
  ).length;

  const transferArticle = store.articles.find((article) => article.slug === transferSlug) ??
    store.articles[0];

  const exportArticleTs = () => {
    if (!transferArticle) return;
    const ts = articleToTypeScript(transferArticle);
    downloadFile(`${transferArticle.slug || "draft"}.ts`, ts, "text/typescript");
    notify(`Downloaded ${transferArticle.slug || "draft"}.ts for the content folder.`);
  };

  const copyArticleTs = async () => {
    if (!transferArticle) return;
    await copyText(
      articleToTypeScript(transferArticle),
      "Article copied as a TypeScript module.",
    );
  };

  const startNewArticle = () => {
    const article = createBlankArticle();
    addArticle(article);
    openArticle(article.id);
  };

  const stats = [
    {
      label: "Articles",
      value: formatNumber(counts.total),
      note: `${counts.published} published · ${counts.scheduled} scheduled`,
    },
    {
      label: "Drafts",
      value: formatNumber(counts.drafts),
      note: counts.drafts ? "In this browser only" : "No unfinished articles",
    },
    {
      label: "Reviews",
      value: formatNumber(counts.reviews),
      note: "Research-based assessments",
    },
    {
      label: "Vehicles",
      value: formatNumber(counts.vehicles),
      note: "Reference catalogue",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-paper p-4 sm:p-5">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-graphite">
              {stat.label}
            </p>
            <p className="mt-2 text-[1.9rem] font-semibold leading-none tabular-nums text-ink">
              {stat.value}
            </p>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">{stat.note}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(300px,1fr)]">
        <div className="space-y-5">
          <Panel
            title="Recently updated"
            description="The last six articles touched in this working copy."
            actions={
              <Button size="sm" variant="secondary" onClick={() => setTab("articles")}>
                All articles <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
            bodyClassName="p-0"
          >
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line">
                    {["Article", "Status", "Updated", ""].map((heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="px-4 py-2 font-mono text-[0.5rem] font-normal uppercase tracking-[0.12em] text-graphite"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {recent.map((article) => (
                    <tr key={article.id} className="border-b border-line last:border-b-0">
                      <td className="max-w-[320px] px-4 py-2.5">
                        <p className="truncate text-[0.8125rem] font-medium text-ink">
                          {article.title || "Untitled draft"}
                        </p>
                        <p className="truncate font-mono text-[0.5625rem] text-graphite">
                          {article.slug ? articlePath(article) : "No slug yet"}
                        </p>
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusBadge status={article.status} />
                      </td>
                      <td className="whitespace-nowrap px-4 py-2.5 text-[0.6875rem] text-graphite">
                        {formatDateTime(article.adminUpdatedAt)}
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => openArticle(article.id)}
                          className="text-[0.6875rem] font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
                        >
                          Edit
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <Panel
            title="Publishing bridge"
            description="The desk is a drafting tool. Nothing is published from this browser."
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {STEPS.map((step, index) => (
                <div key={step.title} className="border border-line bg-white p-3">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-accent-deep">
                    Step {String(index + 1).padStart(2, "0")}
                  </p>
                  <p className="mt-1 text-[0.8125rem] font-semibold text-ink">{step.title}</p>
                  <p className="mt-1 text-[0.6875rem] leading-relaxed text-graphite">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-line pt-4">
              <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-graphite">
                Export one article
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_auto_auto] sm:items-end">
                <SelectField
                  id="overview-transfer-article"
                  label="Article"
                  value={transferArticle?.slug ?? ""}
                  onChange={setTransferSlug}
                  options={[...store.articles]
                    .sort((a, b) => a.title.localeCompare(b.title))
                    .map((article) => ({
                      value: article.slug,
                      label: `${article.title || "Untitled"} — ${article.status}`,
                    }))}
                />
                <Button variant="secondary" onClick={copyArticleTs}>
                  <Check className="h-3.5 w-3.5" /> Copy TS
                </Button>
                <Button variant="primary" onClick={exportArticleTs}>
                  Download .ts
                </Button>
              </div>
              <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">
                Downloads {transferArticle?.slug || "draft"}.ts with the public Article type.
                Remove admin-only fields is automatic. For reviews, use the review editor.
              </p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
              <Button variant="primary" onClick={exportStore}>
                Export working copy (JSON)
              </Button>
              <Button variant="secondary" onClick={requestImport}>
                Import working copy
              </Button>
              <Button variant="ghost" onClick={() => setTab("seo")}>
                SEO checks
              </Button>
            </div>
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
              A JSON bundle carries articles, reviews, vehicles, homepage choices, partner
              settings and reference values. Keep it private: it is an editorial draft, not a
              deployable build.
            </p>
          </Panel>

          <Panel
            title="Content by category"
            description="Distribution across the ten editorial categories."
          >
            <ul className="space-y-2.5">
              {categoryCounts.map(([id, count]) => (
                <li key={id} className="grid grid-cols-[minmax(90px,150px)_1fr_30px] items-center gap-3">
                  <span className="truncate text-[0.6875rem] text-ink">
                    {categoryLabels.get(id) ?? id}
                  </span>
                  <span className="h-1.5 bg-ink/[0.06]" aria-hidden>
                    <span
                      className="block h-full bg-accent/80"
                      style={{ width: `${(count / maxCategory) * 100}%` }}
                    />
                  </span>
                  <span className="text-right font-mono text-[0.625rem] tabular-nums text-graphite">
                    {count}
                  </span>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel title="Quick actions">
            <div className="space-y-2">
              <Button variant="primary" className="w-full" onClick={startNewArticle}>
                <Plus className="h-4 w-4" /> New article draft
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => setTab("reviews")}
              >
                Reviews desk <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                className="w-full"
                onClick={() => setTab("vehicles")}
              >
                Vehicle catalogue <ArrowRight className="h-4 w-4" />
              </Button>
              <Link
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 border border-ink/25 bg-white px-3.5 py-2 text-[0.8125rem] font-medium text-ink transition-colors hover:border-ink hover:bg-paper"
              >
                View public site <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-4 border-t border-line pt-3">
              <Link
                href="/admin"
                className="text-[0.6875rem] text-graphite underline decoration-line underline-offset-4 hover:text-accent"
              >
                Reload the desk
              </Link>
            </div>
          </Panel>

          <Panel title="Homepage selection">
            <dl className="space-y-2.5 text-[0.8125rem]">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-graphite">Lead story</dt>
                <dd className="max-w-[180px] text-right font-medium text-ink">
                  {lead?.title || "Not selected"}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-graphite">Featured reviews</dt>
                <dd className="font-mono text-xs text-ink">{selectedReviews} / 3</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-graphite">Featured tools</dt>
                <dd className="font-mono text-xs text-ink">{selectedTools} / 4</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-graphite">Visible sections</dt>
                <dd className="font-mono text-xs text-ink">
                  {store.settings.homepage.sections.filter((section) => section.visible).length}{" "}
                  / {store.settings.homepage.sections.length}
                </dd>
              </div>
            </dl>
            <Button
              size="sm"
              variant="secondary"
              className="mt-4 w-full"
              onClick={() => setTab("homepage")}
            >
              Edit homepage
            </Button>
          </Panel>

          {scheduled.length ? (
            <Panel title="Scheduled" description="Local scheduling only; dates do not fire.">
              <ul className="space-y-3">
                {scheduled.map((article) => (
                  <li key={article.id}>
                    <button
                      type="button"
                      onClick={() => openArticle(article.id)}
                      className="block w-full text-left"
                    >
                      <p className="text-[0.8125rem] font-medium leading-snug text-ink hover:text-accent">
                        {article.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[0.5625rem] text-graphite">
                        {formatDateTime(article.scheduledFor)}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}

          <Panel title="Reference values" description="UK figures used by the calculators.">
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-graphite">Petrol</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {store.settings.reference.petrolPpl}p/L
                </dd>
              </div>
              <div>
                <dt className="text-graphite">Diesel</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {store.settings.reference.dieselPpl}p/L
                </dd>
              </div>
              <div>
                <dt className="text-graphite">Electricity</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {store.settings.reference.electricityPpkwh}p/kWh
                </dd>
              </div>
              <div>
                <dt className="text-graphite">VED standard</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {formatCurrency(store.settings.reference.vedStandard)}
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-[0.6875rem] text-graphite">
              Last checked: {store.settings.reference.lastChecked}
            </p>
            <Button
              size="sm"
              variant="secondary"
              className="mt-3 w-full"
              onClick={() => setTab("reference")}
            >
              Edit reference values
            </Button>
          </Panel>

          <InlineNotice tone="info" title="Editorial independence">
            Sponsored or partner material must be labelled and must not be presented as
            independent editorial. The Digital Infohub credit is a builder credit, not an
            endorsement of editorial verdicts.
          </InlineNotice>
        </div>
      </div>
    </div>
  );
}
