"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  InlineNotice,
  Panel,
  TextAreaField,
  TextField,
  Toggle,
} from "@/components/admin/ui";
import type { PartnerSettings } from "@/components/admin/types";
import { Check, Reset, ArrowUpRight } from "@/components/ui/icons";

export function PartnerPanel() {
  const { store, updateSettings, notify } = useAdmin();
  const [settings, setSettings] = useState<PartnerSettings>(() =>
    JSON.parse(JSON.stringify(store.settings.partner)) as PartnerSettings,
  );
  const [saved, setSaved] = useState(true);
  const [urlError, setUrlError] = useState("");

  const update = (patch: Partial<PartnerSettings>) => {
    setSettings((previous) => ({ ...previous, ...patch }));
    setSaved(false);
  };

  const updatePlacement = (id: string, enabled: boolean) => {
    update({
      placements: settings.placements.map((placement) =>
        placement.id === id ? { ...placement, enabled } : placement,
      ),
    });
  };

  const save = () => {
    let parsed: URL;
    try {
      parsed = new URL(settings.url);
    } catch {
      setUrlError("Enter a complete https:// address.");
      notify("The partner URL is not valid.", "error");
      return;
    }
    if (parsed.protocol !== "https:") {
      setUrlError("Partner links must use https://.");
      notify("Partner links must use https://.", "error");
      return;
    }
    setUrlError("");
    updateSettings("partner", settings);
    setSaved(true);
    notify("Partner settings saved to the local working copy.");
  };

  const discard = () => {
    setSettings(JSON.parse(JSON.stringify(store.settings.partner)) as PartnerSettings);
    setUrlError("");
    setSaved(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-graphite">
          The Digital Infohub partner feature and any future sponsored placements.
        </p>
        <div className="flex gap-2">
          {!saved ? (
            <Button variant="ghost" onClick={discard}>
              <Reset className="h-3.5 w-3.5" /> Discard
            </Button>
          ) : null}
          <Button variant="primary" onClick={save} disabled={saved}>
            <Check className="h-4 w-4" /> {saved ? "Saved" : "Save partner settings"}
          </Button>
        </div>
      </div>

      <InlineNotice tone="warning" title="Editorial independence">
        Sponsored material must carry a visible label wherever it appears and must never be
        presented as an independent editorial recommendation. A builder credit is not a sponsored
        endorsement. Scores and verdicts cannot be sold.
      </InlineNotice>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-4">
          <Panel title="Partner identity">
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  id="partner-name"
                  label="Partner name"
                  required
                  value={settings.name}
                  onChange={(value) => update({ name: value })}
                />
                <TextField
                  id="partner-label"
                  label="Label"
                  required
                  value={settings.label}
                  onChange={(value) => update({ label: value })}
                  hint="Shown above the box"
                />
              </div>
              <TextField
                id="partner-url"
                label="Destination URL"
                required
                type="url"
                mono
                value={settings.url}
                onChange={(value) => {
                  update({ url: value });
                  if (urlError) setUrlError("");
                }}
                error={urlError}
                hint="https only"
              />
              <TextAreaField
                id="partner-description"
                label="Description"
                required
                value={settings.description}
                onChange={(value) => update({ description: value })}
                rows={4}
              />
              <TextField
                id="partner-cta"
                label="Call to action"
                value={settings.ctaLabel}
                onChange={(value) => update({ ctaLabel: value })}
              />
              <div className="border-t border-line pt-4">
                <Toggle
                  label="Sponsored label visible"
                  description="Required for paid placements. Do not disable for advertising."
                  checked={settings.sponsored}
                  onChange={(sponsored) => update({ sponsored })}
                />
              </div>
            </div>
          </Panel>

          <Panel title="Placements" description="Where the partner box may appear. The footer credit is permanent.">
            <ul className="divide-y divide-line">
              {settings.placements.map((placement) => (
                <li key={placement.id} className="py-3">
                  <Toggle
                    label={placement.label}
                    description={`${placement.description}${
                      placement.id === "footer" ? " This should stay enabled for the builder credit." : ""
                    }`}
                    checked={placement.enabled}
                    onChange={(enabled) => updatePlacement(placement.id, enabled)}
                    disabled={placement.id === "footer"}
                  />
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <div className="space-y-4">
          <Panel title="Partner box preview">
            <div className="border border-line bg-paper-deep/60 p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="border border-ink/15 bg-paper px-2 py-1 font-mono text-[0.5rem] uppercase tracking-[0.14em] text-graphite">
                  {settings.sponsored ? settings.label : "Partner"}
                </span>
                <span className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-graphite/70">
                  Partner
                </span>
              </div>
              <p className="text-sm leading-relaxed text-ink">
                <strong className="font-semibold">The Motoring Index</strong> was built by{" "}
                {settings.name}. {settings.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.06em] text-ink">
                {settings.ctaLabel || "Explore partner"} <ArrowUpRight className="h-4 w-4" />
              </span>
              <p className="mt-4 border-t border-line pt-3 text-[0.625rem] leading-relaxed text-graphite">
                This is a partner feature. It is not an independent editorial recommendation.
              </p>
            </div>
          </Panel>

          <Panel title="Destination check">
            <p className="break-all font-mono text-[0.625rem] text-graphite">{settings.url}</p>
            <a
              href={settings.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-[0.6875rem] font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
            >
              Open destination <ArrowUpRight className="h-3 w-3" />
            </a>
            <p className="mt-3 text-[0.6875rem] leading-relaxed text-graphite">
              Only link to a real destination. Do not invent partner articles, tools or URLs to
              fill a context slot.
            </p>
          </Panel>

          <InlineNotice tone="info" title="Future paid placements">
            Any new sponsored slot needs a label, a named sponsor, a start and end date, and a
            record of who approved it. Keep editorial decisions separate from commercial ones.
          </InlineNotice>
        </div>
      </div>
    </div>
  );
}
