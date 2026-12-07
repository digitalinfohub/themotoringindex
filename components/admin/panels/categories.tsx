"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  InlineNotice,
  Panel,
  TextAreaField,
  TextField,
} from "@/components/admin/ui";
import type { CategorySettings } from "@/components/admin/types";
import { Check, Minus, Plus, Reset } from "@/components/ui/icons";

export function CategoriesPanel() {
  const { store, updateSettings, notify } = useAdmin();
  const [categories, setCategories] = useState<CategorySettings[]>(() =>
    JSON.parse(JSON.stringify(store.settings.categories)) as CategorySettings[],
  );
  const [saved, setSaved] = useState(true);

  const update = (id: string, patch: Partial<CategorySettings>) => {
    setCategories((previous) =>
      previous.map((category) => (category.id === id ? { ...category, ...patch } : category)),
    );
    setSaved(false);
  };

  const move = (index: number, direction: -1 | 1) => {
    const next = [...categories];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setCategories(next.map((category, position) => ({ ...category, order: position })));
    setSaved(false);
  };

  const save = () => {
    updateSettings(
      "categories",
      categories.map((category, index) => ({ ...category, order: index })),
    );
    setSaved(true);
    notify("Category settings saved to the local working copy.");
  };

  const discard = () => {
    setCategories(JSON.parse(JSON.stringify(store.settings.categories)) as CategorySettings[]);
    setSaved(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-graphite">
          Ten editorial categories. Labels and descriptions appear across hubs, cards and search;
          order controls navigation.
        </p>
        <div className="flex gap-2">
          {!saved ? (
            <Button variant="ghost" onClick={discard}>
              <Reset className="h-3.5 w-3.5" /> Discard
            </Button>
          ) : null}
          <Button variant="primary" onClick={save} disabled={saved}>
            <Check className="h-4 w-4" /> {saved ? "Saved" : "Save categories"}
          </Button>
        </div>
      </div>

      <InlineNotice tone="info" title="Category IDs are fixed">
        The internal IDs (for example <code className="font-mono">electric-vehicles</code>) connect
        articles, routes and filters. Renaming a display label is safe; changing an ID is a
        development change, not an editorial one.
      </InlineNotice>

      <div className="space-y-3">
        {categories.map((category, index) => (
          <Panel key={category.id} bodyClassName="p-4">
            <div className="grid gap-4 lg:grid-cols-[40px_minmax(0,1fr)_minmax(0,1.6fr)]">
              <div className="flex items-start gap-2 lg:flex-col">
                <span className="font-mono text-[0.625rem] tabular-nums text-graphite">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex gap-1 lg:mt-1">
                  <button
                    type="button"
                    onClick={() => move(index, -1)}
                    disabled={index === 0}
                    aria-label={`Move ${category.label} up`}
                    className="flex h-6 w-6 items-center justify-center border border-ink/15 text-graphite disabled:opacity-30"
                  >
                    <Minus className="h-3 w-3 rotate-90" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(index, 1)}
                    disabled={index === categories.length - 1}
                    aria-label={`Move ${category.label} down`}
                    className="flex h-6 w-6 items-center justify-center border border-ink/15 text-graphite disabled:opacity-30"
                  >
                    <Plus className="h-3 w-3 rotate-90" />
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <TextField
                  id={`category-label-${category.id}`}
                  label="Display label"
                  required
                  value={category.label}
                  onChange={(value) => update(category.id, { label: value })}
                />
                <TextField
                  id={`category-short-${category.id}`}
                  label="Short label"
                  value={category.shortLabel}
                  onChange={(value) => update(category.id, { shortLabel: value })}
                  hint="Cards and chips"
                />
                <p className="break-all font-mono text-[0.5625rem] text-graphite">
                  ID: {category.id}
                </p>
              </div>
              <TextAreaField
                id={`category-description-${category.id}`}
                label="Description"
                value={category.description}
                onChange={(value) => update(category.id, { description: value })}
                rows={4}
                hint="Lead text on the topic page"
              />
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
