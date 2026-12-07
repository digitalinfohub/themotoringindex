"use client";

import { useMemo, useState } from "react";
import { Markdown } from "@/components/editorial/markdown";
import { withBasePath } from "@/lib/paths";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  CharCount,
  EmptyState,
  FormSection,
  InlineNotice,
  Panel,
  SearchInput,
  SelectField,
  TextAreaField,
  TextField,
  inputClass,
} from "@/components/admin/ui";
import {
  createBlankReview,
  downloadFile,
  formatDay,
  reviewAverage,
  reviewToTypeScript,
  validateReview,
  type FieldErrors,
} from "@/components/admin/store";
import type { AdminReview } from "@/components/admin/types";
import { SCORE_FIELDS } from "@/components/admin/types";
import type { Review } from "@/lib/content/types";
import { formatNumber } from "@/lib/format";
import { ArrowRight, Plus, Reset } from "@/components/ui/icons";

const splitLines = (value: string) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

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

export function ReviewsPanel() {
  const { store, addReview, updateReview, removeReview, notify, copyText } = useAdmin();
  const [draft, setDraft] = useState<AdminReview | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const [basisFilter, setBasisFilter] = useState("All");
  const [preview, setPreview] = useState(false);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return [...store.reviews]
      .sort(
        (a, b) =>
          new Date(b.adminUpdatedAt).getTime() - new Date(a.adminUpdatedAt).getTime(),
      )
      .filter(
        (review) =>
          (!query ||
            review.title.toLowerCase().includes(query) ||
            review.slug.toLowerCase().includes(query)) &&
          (basisFilter === "All" || review.basis === basisFilter),
      );
  }, [store.reviews, search, basisFilter]);

  const vehicleFor = (id: string) => store.vehicles.find((vehicle) => vehicle.id === id);

  const open = (review: AdminReview, fresh = false) => {
    setDraft(JSON.parse(JSON.stringify(review)) as AdminReview);
    setErrors({});
    setDeleting(false);
    setIsNew(fresh);
    setPreview(false);
  };

  const update = (patch: Partial<AdminReview>) => {
    setDraft((previous) => {
      if (!previous) return previous;
      const next = { ...previous, ...patch };
      if (patch.scores) next.overall = reviewAverage(next.scores);
      return next;
    });
  };

  const updateScore = (key: keyof Review["scores"], value: number) => {
    setDraft((previous) => {
      if (!previous) return previous;
      const scores = { ...previous.scores, [key]: value };
      return { ...previous, scores, overall: reviewAverage(scores) };
    });
  };

  const save = () => {
    if (!draft) return;
    setSaving(true);
    const candidate = { ...draft, overall: reviewAverage(draft.scores) };
    const nextErrors = validateReview(candidate, store.reviews);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      setSaving(false);
      notify("Review needs attention before it can be saved.", "error");
      return;
    }
    if (isNew) {
      addReview(candidate);
      notify(`“${candidate.title}” added to the local working copy.`);
      setIsNew(false);
    } else {
      updateReview(candidate);
      notify(`“${candidate.title}” saved locally.`);
    }
    setDraft(candidate);
    setErrors({});
    setSaving(false);
  };

  const copyTs = async () => {
    if (!draft) return;
    await copyText(reviewToTypeScript(draft), "Review copied as TypeScript.");
  };

  const downloadTs = () => {
    if (!draft) return;
    downloadFile(`${draft.slug || "review"}.ts`, reviewToTypeScript(draft), "text/typescript");
    notify(`Downloaded ${draft.slug || "review"}.ts.`);
  };

  if (draft) {
    const vehicle = vehicleFor(draft.vehicleId);
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setDraft(null)}>
              ← All reviews
            </Button>
            <span className="hidden h-4 w-px bg-line sm:block" aria-hidden />
            <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite">
              {isNew ? "New review" : `Editing · ${vehicle ? `${vehicle.manufacturer} ${vehicle.model}` : "unlinked"}`}
            </span>
            <span className="border border-ink/15 bg-white px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite">
              {draft.basis}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={copyTs}>
              Copy TS
            </Button>
            <Button variant="secondary" size="sm" onClick={downloadTs}>
              Download .ts
            </Button>
            <Button variant="danger" size="sm" onClick={() => setDeleting(true)}>
              Delete
            </Button>
          </div>
        </div>

        {deleting ? (
          <InlineNotice tone="error" title="Delete this review from the working copy?">
            <p>The published content in the project is not affected. Export a bundle first if you need a backup.</p>
            <div className="mt-2 flex gap-2">
              <Button
                size="sm"
                variant="danger"
                onClick={() => {
                  removeReview(draft.id);
                  setDraft(null);
                  notify("Review removed from the local working copy.", "info");
                }}
              >
                Delete review
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setDeleting(false)}>
                Keep review
              </Button>
            </div>
          </InlineNotice>
        ) : null}

        {Object.keys(errors).length ? (
          <InlineNotice tone="error" title="Check these fields">
            <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
              {Object.entries(errors).map(([field, message]) => (
                <li key={field}>{message}</li>
              ))}
            </ul>
          </InlineNotice>
        ) : null}

        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0 space-y-5">
            <Panel title="Review identity">
              <div className="space-y-4">
                <TextField
                  id="review-title"
                  label="Headline"
                  required
                  value={draft.title}
                  onChange={(value) => update({ title: value })}
                  error={errors.title}
                  placeholder="MG4 EV review: the value benchmark for electric hatchbacks"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    id="review-slug"
                    label="URL slug"
                    required
                    mono
                    value={draft.slug}
                    onChange={(value) => update({ slug: value })}
                    error={errors.slug}
                    hint="/reviews/…"
                  />
                  <SelectField
                    id="review-vehicle"
                    label="Linked vehicle"
                    required
                    value={draft.vehicleId}
                    onChange={(value) => update({ vehicleId: value })}
                    error={errors.vehicleId}
                    options={[
                      { value: "", label: "Choose a vehicle…" },
                      ...store.vehicles.map((item) => ({
                        value: item.id,
                        label: `${item.manufacturer} ${item.model} — ${item.variant}`,
                      })),
                    ]}
                  />
                </div>
                <TextAreaField
                  id="review-standfirst"
                  label="Standfirst"
                  required
                  value={draft.standfirst}
                  onChange={(value) => update({ standfirst: value })}
                  error={errors.standfirst}
                  rows={3}
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    id="review-publishedAt"
                    label="Published"
                    type="date"
                    required
                    value={draft.publishedAt}
                    onChange={(value) => update({ publishedAt: value })}
                    error={errors.publishedAt}
                  />
                  <SelectField
                    id="review-basis"
                    label="Basis of assessment"
                    value={draft.basis}
                    onChange={(value) =>
                      update({ basis: value as AdminReview["basis"] })
                    }
                    hint="Never claim a road test without evidence"
                    options={[
                      { value: "Research-based", label: "Research-based" },
                      { value: "Road test", label: "Road test" },
                    ]}
                  />
                </div>
              </div>
            </Panel>

            <Panel title="Scores" description="Ten categories, each out of 10. The overall score is the average, rounded to one decimal.">
              <div className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {SCORE_FIELDS.map(({ key, label }) => (
                  <div key={key}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-3">
                      <label htmlFor={`review-score-${key}`} className="text-xs font-medium text-ink">
                        {label}
                      </label>
                      <span className="font-mono text-xs tabular-nums text-graphite">
                        {draft.scores[key].toFixed(1)}
                      </span>
                    </div>
                    <input
                      id={`review-score-${key}`}
                      type="range"
                      min={0}
                      max={10}
                      step={0.5}
                      value={draft.scores[key]}
                      onChange={(event) => updateScore(key, Number(event.target.value))}
                      className="w-full cursor-pointer"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="text-xs text-graphite">Overall score (computed)</p>
                <p className="font-sans text-2xl font-semibold tabular-nums text-ink">
                  {reviewAverage(draft.scores).toFixed(1)}
                  <span className="ml-1 text-xs font-normal text-graphite">/ 10</span>
                </p>
              </div>
            </Panel>

            <Panel
              title="Written assessment"
              description="Required sections: Overview, Exterior design, Interior quality and comfort, Driving experience and performance, Technology, Practicality, Safety, Running costs, Verdict."
              actions={
                <div className="inline-flex border border-ink/20">
                  <button
                    type="button"
                    onClick={() => setPreview(false)}
                    aria-pressed={!preview}
                    className={`px-2.5 py-1 text-[0.6875rem] ${!preview ? "bg-ink text-paper" : "bg-white text-graphite"}`}
                  >
                    Write
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreview(true)}
                    aria-pressed={preview}
                    className={`border-l border-ink/20 px-2.5 py-1 text-[0.6875rem] ${preview ? "bg-ink text-paper" : "bg-white text-graphite"}`}
                  >
                    Preview
                  </button>
                </div>
              }
              bodyClassName="p-0"
            >
              {preview ? (
                <div className="max-h-[560px] overflow-y-auto bg-white px-5 py-5">
                  {draft.body.trim() ? (
                    <Markdown content={draft.body} className="max-w-none text-[0.9375rem]" />
                  ) : (
                    <p className="text-sm text-graphite">Nothing to preview yet.</p>
                  )}
                </div>
              ) : (
                <textarea
                  id="review-body"
                  aria-label="Review body in Markdown"
                  value={draft.body}
                  onChange={(event) => update({ body: event.target.value })}
                  rows={20}
                  spellCheck
                  placeholder={"State the basis of the assessment in the overview.\n\n## Overview\n\n## Exterior design\n…"}
                  className="w-full resize-y border-0 bg-white px-4 py-4 font-mono text-[0.8125rem] leading-relaxed text-ink focus:outline-none focus:ring-2 focus:ring-inset focus:ring-accent/30"
                />
              )}
              {errors.body ? (
                <p className="border-t border-accent/20 bg-accent/[0.04] px-4 py-2 text-xs text-accent-deep">
                  {errors.body}
                </p>
              ) : null}
            </Panel>

            <Panel title="Pros, cons and verdict">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextAreaField
                  id="review-pros"
                  label="Advantages"
                  required
                  value={draft.pros.join("\n")}
                  onChange={(value) => update({ pros: splitLines(value) })}
                  error={errors.pros}
                  hint="One per line"
                  rows={5}
                />
                <TextAreaField
                  id="review-cons"
                  label="Disadvantages"
                  required
                  value={draft.cons.join("\n")}
                  onChange={(value) => update({ cons: splitLines(value) })}
                  error={errors.cons}
                  hint="One per line"
                  rows={5}
                />
              </div>
              <div className="mt-4 space-y-4">
                <TextAreaField
                  id="review-verdict"
                  label="Verdict"
                  required
                  value={draft.verdict}
                  onChange={(value) => update({ verdict: value })}
                  error={errors.verdict}
                  rows={4}
                />
                <TextAreaField
                  id="review-bestFor"
                  label="Best for"
                  value={draft.bestFor.join("\n")}
                  onChange={(value) => update({ bestFor: splitLines(value) })}
                  hint="One use case per line"
                  rows={3}
                />
              </div>
            </Panel>
          </div>

          <div className="space-y-5 xl:sticky xl:top-[64px] xl:self-start">
            <Panel title="Save">
              <Button variant="primary" className="w-full" onClick={save} disabled={saving}>
                {saving ? "Saving…" : "Save review"}
              </Button>
              <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">
                Saves to this browser&apos;s working copy. Export TypeScript to publish through the
                content pipeline.
              </p>
            </Panel>

            <Panel title="Vehicle">
              {vehicle ? (
                <div className="space-y-2 text-xs">
                  <div className="border border-line bg-white p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(vehicle.image)}
                      alt={vehicle.imageAlt}
                      className="h-28 w-full object-cover"
                    />
                  </div>
                  <p className="text-sm font-semibold text-ink">
                    {vehicle.manufacturer} {vehicle.model}
                  </p>
                  <p className="text-graphite">{vehicle.variant}</p>
                  <dl className="mt-2 space-y-1.5 border-t border-line pt-2 text-[0.6875rem]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">Price from</dt>
                      <dd className="font-mono text-ink">£{formatNumber(vehicle.priceFrom)}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">Power</dt>
                      <dd className="font-mono text-ink">{vehicle.powerHp} hp</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-graphite">Fuel</dt>
                      <dd className="text-ink">{vehicle.fuelType}</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <p className="text-xs text-graphite">Choose a vehicle to show its details.</p>
              )}
            </Panel>

            <Panel title="Images">
              <div className="space-y-3">
                <SelectField
                  id="review-image-library"
                  label="Image library"
                  value={IMAGE_LIBRARY.includes(draft.image) ? draft.image : ""}
                  onChange={(value) => value && update({ image: value })}
                  options={[
                    { value: "", label: "Keep current path" },
                    ...IMAGE_LIBRARY.map((path) => ({ value: path, label: path })),
                  ]}
                />
                <TextField
                  id="review-image"
                  label="Image path"
                  required
                  mono
                  value={draft.image}
                  onChange={(value) => update({ image: value })}
                  error={errors.image}
                />
                <TextAreaField
                  id="review-imageAlt"
                  label="Alt text"
                  required
                  value={draft.imageAlt}
                  onChange={(value) => update({ imageAlt: value })}
                  error={errors.imageAlt}
                  rows={2}
                />
                <p className="text-[0.6875rem] leading-relaxed text-graphite">
                  All library images are illustrative. The public review template labels them
                  &quot;Illustrative image&quot;.
                </p>
              </div>
            </Panel>

            <Panel title="SEO">
              <div className="space-y-3">
                <div>
                  <div className="mb-1 flex items-baseline justify-between">
                    <label htmlFor="review-seoTitle" className="text-xs font-semibold text-ink">
                      Search title
                    </label>
                    <CharCount value={draft.seoTitle ?? ""} ideal={60} max={70} />
                  </div>
                  <input
                    id="review-seoTitle"
                    value={draft.seoTitle ?? ""}
                    onChange={(event) => update({ seoTitle: event.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <div className="mb-1 flex items-baseline justify-between">
                    <label htmlFor="review-seoDescription" className="text-xs font-semibold text-ink">
                      Meta description
                    </label>
                    <CharCount value={draft.seoDescription ?? ""} ideal={155} max={170} />
                  </div>
                  <textarea
                    id="review-seoDescription"
                    rows={3}
                    value={draft.seoDescription ?? ""}
                    onChange={(event) => update({ seoDescription: event.target.value })}
                    className={inputClass}
                  />
                </div>
                <p className="break-all font-mono text-[0.5625rem] text-graphite">
                  /reviews/{draft.slug || "slug"}
                </p>
              </div>
            </Panel>

            <InlineNotice tone="warning" title="Road tests require evidence">
              Set the basis to &quot;Road test&quot; only when a physical test happened and the
              supporting notes are recorded. Structured data and page copy both repeat the basis,
              so a false claim would be visible and misleading.
            </InlineNotice>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-graphite">
          {formatNumber(store.reviews.length)} research-based reviews. Overall scores are the
          average of ten categories.
        </p>
        <Button
          variant="primary"
          onClick={() => open(createBlankReview(store.vehicles[0]?.id ?? ""), true)}
        >
          <Plus className="h-4 w-4" /> New review
        </Button>
      </div>

      <Panel bodyClassName="p-3">
        <div className="grid gap-3 sm:grid-cols-[1.6fr_1fr]">
          <SearchInput
            value={search}
            onChange={setSearch}
            label="Search reviews"
            placeholder="Search by headline or slug"
          />
          <SelectField
            id="reviews-basis-filter"
            label="Basis"
            value={basisFilter}
            onChange={setBasisFilter}
            options={[
              { value: "All", label: "All bases" },
              { value: "Research-based", label: "Research-based" },
              { value: "Road test", label: "Road test" },
            ]}
          />
        </div>
      </Panel>

      {filtered.length ? (
        <div className="overflow-x-auto border border-line bg-paper">
          <table className="w-full min-w-[720px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                {["Vehicle", "Overall", "Basis", "Published", ""].map((heading) => (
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
              {filtered.map((review) => {
                const vehicle = vehicleFor(review.vehicleId);
                return (
                  <tr key={review.id} className="border-b border-line last:border-b-0 hover:bg-white/60">
                    <td className="max-w-[360px] px-3 py-3">
                      <button type="button" onClick={() => open(review)} className="block w-full text-left">
                        <span className="block truncate text-[0.8125rem] font-medium text-ink">
                          {vehicle ? `${vehicle.manufacturer} ${vehicle.model}` : review.title}
                        </span>
                        <span className="mt-0.5 block truncate font-mono text-[0.5625rem] text-graphite">
                          /reviews/{review.slug}
                        </span>
                      </button>
                    </td>
                    <td className="px-3 py-3 font-mono text-sm tabular-nums text-ink">
                      {review.overall.toFixed(1)}
                    </td>
                    <td className="px-3 py-3 text-[0.6875rem] text-graphite">{review.basis}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-[0.6875rem] text-graphite">
                      {formatDay(review.publishedAt)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => open(review)}
                        className="inline-flex items-center gap-1 text-[0.6875rem] font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
                      >
                        Edit <ArrowRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="No reviews match those filters"
          description="Clear the search or add a new review draft."
          action={<Button variant="secondary" onClick={() => { setSearch(""); setBasisFilter("All"); }}><Reset className="h-4 w-4" /> Clear filters</Button>}
        />
      )}
    </div>
  );
}
