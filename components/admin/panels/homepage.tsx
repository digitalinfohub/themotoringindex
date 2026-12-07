"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  InlineNotice,
  Panel,
  SelectField,
  Toggle,
} from "@/components/admin/ui";
import type { HomepageSettings } from "@/components/admin/types";
import { tools } from "@/lib/site";
import { formatNumber } from "@/lib/format";
import { withBasePath } from "@/lib/paths";
import { Check, Minus, Plus, Reset } from "@/components/ui/icons";

export function HomepagePanel() {
  const { store, updateSettings, notify } = useAdmin();
  const [settings, setSettings] = useState<HomepageSettings>(() =>
    JSON.parse(JSON.stringify(store.settings.homepage)) as HomepageSettings,
  );
  const [saved, setSaved] = useState(true);

  const update = (patch: Partial<HomepageSettings>) => {
    setSettings((previous) => ({ ...previous, ...patch }));
    setSaved(false);
  };

  const toggleReview = (slug: string) => {
    if (settings.reviewSlugs.includes(slug)) {
      update({ reviewSlugs: settings.reviewSlugs.filter((item) => item !== slug) });
      return;
    }
    if (settings.reviewSlugs.length >= 3) {
      notify("The homepage shows three featured reviews. Remove one first.", "error");
      return;
    }
    update({ reviewSlugs: [...settings.reviewSlugs, slug] });
  };

  const toggleTool = (slug: string) => {
    if (settings.toolSlugs.includes(slug)) {
      update({ toolSlugs: settings.toolSlugs.filter((item) => item !== slug) });
      return;
    }
    if (settings.toolSlugs.length >= 4) {
      notify("The homepage tool row holds four tools. Remove one first.", "error");
      return;
    }
    update({ toolSlugs: [...settings.toolSlugs, slug] });
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const next = [...settings.sections];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    update({ sections: next });
  };

  const save = () => {
    updateSettings("homepage", settings);
    setSaved(true);
    notify("Homepage selection saved to the local working copy.");
  };

  const discard = () => {
    setSettings(JSON.parse(JSON.stringify(store.settings.homepage)) as HomepageSettings);
    setSaved(true);
  };

  const lead = store.articles.find((article) => article.slug === settings.leadSlug);
  const selectedReviews = settings.reviewSlugs
    .map((slug) => store.reviews.find((review) => review.slug === slug))
    .filter((review): review is NonNullable<typeof review> => Boolean(review));
  const selectedTools = settings.toolSlugs
    .map((slug) => tools.find((tool) => tool.slug === slug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-graphite">
          Choose what the public homepage features. These selections are applied by the build when
          exported; they do not change the live site from this browser.
        </p>
        <div className="flex gap-2">
          {!saved ? (
            <Button variant="ghost" onClick={discard}>
              <Reset className="h-3.5 w-3.5" /> Discard
            </Button>
          ) : null}
          <Button variant="primary" onClick={save} disabled={saved}>
            <Check className="h-4 w-4" /> {saved ? "Saved" : "Save homepage settings"}
          </Button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div className="space-y-4">
          <Panel title="Lead story" description="The single editorial feature at the top of the homepage.">
            <SelectField
              id="homepage-lead"
              label="Lead article"
              value={settings.leadSlug}
              onChange={(value) => update({ leadSlug: value })}
              options={[
                { value: "", label: "No lead selected" },
                ...[...store.articles]
                  .sort((a, b) => a.title.localeCompare(b.title))
                  .map((article) => ({
                    value: article.slug,
                    label: `${article.title || "Untitled"} — ${article.status}`,
                  })),
              ]}
              hint="Published status is recommended"
            />
            {lead ? (
              <div className="mt-3 flex gap-3 border border-line bg-white p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(lead.image)}
                  alt={lead.imageAlt}
                  className="h-16 w-24 shrink-0 object-cover"
                />
                <div className="min-w-0">
                  <p className="line-clamp-2 text-xs font-semibold leading-snug text-ink">
                    {lead.title}
                  </p>
                  <p className="mt-1 font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
                    {lead.status} · {lead.readingMinutes} min read
                  </p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs text-graphite">Choose an article to preview the lead.</p>
            )}
          </Panel>

          <Panel
            title="Featured reviews"
            description={`Select up to three. ${settings.reviewSlugs.length} of 3 selected.`}
          >
            <ul className="divide-y divide-line border-y border-line">
              {store.reviews.map((review) => {
                const checked = settings.reviewSlugs.includes(review.slug);
                return (
                  <li key={review.id}>
                    <label className="flex cursor-pointer items-center gap-3 py-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleReview(review.slug)}
                        className="h-4 w-4 accent-[#C2462B]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.8125rem] text-ink">
                          {review.title}
                        </span>
                        <span className="block font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite">
                          {review.basis} · {review.overall.toFixed(1)}/10
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
              The public homepage currently displays the three most recent reviews. A selected set
              is carried in the exported bundle for the build.
            </p>
          </Panel>

          <Panel
            title="Featured tools"
            description={`Select up to four. ${settings.toolSlugs.length} of 4 selected.`}
          >
            <ul className="divide-y divide-line border-y border-line">
              {tools.map((tool) => {
                const checked = settings.toolSlugs.includes(tool.slug);
                return (
                  <li key={tool.slug}>
                    <label className="flex cursor-pointer items-center gap-3 py-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleTool(tool.slug)}
                        className="h-4 w-4 accent-[#C2462B]"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[0.8125rem] text-ink">
                          {tool.name}
                        </span>
                        <span className="block text-[0.625rem] text-graphite">
                          {tool.group} · {tool.duration}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <Panel title="Section order and visibility">
            <ul className="divide-y divide-line border-y border-line">
              {settings.sections.map((section, index) => (
                <li key={section.id} className="flex flex-wrap items-center gap-3 py-3">
                  <span className="w-6 font-mono text-[0.5625rem] tabular-nums text-graphite">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-[120px] flex-1 text-[0.8125rem] font-medium text-ink">
                    {section.label}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveSection(index, -1)}
                      disabled={index === 0}
                      className="flex h-7 w-7 items-center justify-center border border-ink/15 text-graphite disabled:opacity-30"
                      aria-label={`Move ${section.label} up`}
                    >
                      <Minus className="h-3 w-3 rotate-90" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(index, 1)}
                      disabled={index === settings.sections.length - 1}
                      className="flex h-7 w-7 items-center justify-center border border-ink/15 text-graphite disabled:opacity-30"
                      aria-label={`Move ${section.label} down`}
                    >
                      <Plus className="h-3 w-3 rotate-90" />
                    </button>
                  </div>
                  <div className="w-[150px]">
                    <Toggle
                      label={section.visible ? "Visible" : "Hidden"}
                      checked={section.visible}
                      onChange={(visible) =>
                        update({
                          sections: settings.sections.map((item) =>
                            item.id === section.id ? { ...item, visible } : item,
                          ),
                        })
                      }
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
              The public homepage is currently a fixed editorial layout. Visibility and ordering
              here are stored for the next build and do not rewrite the live page automatically.
            </p>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Preview" description="A compact view of the current selection.">
            <div className="border border-line bg-white">
              {lead ? (
                <div className="border-b border-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(lead.image)}
                    alt={lead.imageAlt}
                    className="aspect-[16/9] w-full object-cover"
                  />
                  <div className="p-3">
                    <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-accent-deep">
                      Lead story
                    </p>
                    <p className="mt-1 text-sm font-semibold leading-snug text-ink">
                      {lead.title}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="p-4 text-xs text-graphite">No lead story selected.</p>
              )}
              <div className="p-3">
                <p className="font-mono text-[0.5rem] uppercase tracking-[0.12em] text-graphite">
                  Featured reviews · {selectedReviews.length}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {selectedReviews.map((review) => (
                    <li key={review.id} className="flex items-start justify-between gap-2 text-xs">
                      <span className="line-clamp-2 text-ink">{review.title}</span>
                      <span className="shrink-0 font-mono tabular-nums text-graphite">
                        {review.overall.toFixed(1)}
                      </span>
                    </li>
                  ))}
                  {!selectedReviews.length ? (
                    <li className="text-[0.6875rem] text-graphite">None selected.</li>
                  ) : null}
                </ul>
                <p className="mt-3 border-t border-line pt-2 font-mono text-[0.5rem] uppercase tracking-[0.12em] text-graphite">
                  Featured tools · {selectedTools.length}
                </p>
                <ul className="mt-2 space-y-1">
                  {selectedTools.map((tool) => (
                    <li key={tool.slug} className="text-xs text-ink">
                      {tool.shortName}
                    </li>
                  ))}
                  {!selectedTools.length ? (
                    <li className="text-[0.6875rem] text-graphite">None selected.</li>
                  ) : null}
                </ul>
              </div>
            </div>
          </Panel>

          <Panel title="Visible sections">
            <p className="font-mono text-2xl font-semibold tabular-nums text-ink">
              {settings.sections.filter((section) => section.visible).length}
              <span className="ml-1 font-sans text-xs font-normal text-graphite">
                of {settings.sections.length}
              </span>
            </p>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">
              A visible section can still be empty if it has no published content. Check the
              homepage after a build.
            </p>
          </Panel>

          <InlineNotice tone="info" title="Editorial independence">
            Homepage selection is an editorial decision. Sponsored placements and Digital Infohub
            partner boxes must remain labelled and must never be mixed into the lead story slot.
          </InlineNotice>
        </div>
      </div>
    </div>
  );
}
