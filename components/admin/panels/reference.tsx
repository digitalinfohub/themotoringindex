"use client";

import { useState } from "react";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  InlineNotice,
  NumberField,
  Panel,
  TextAreaField,
  TextField,
} from "@/components/admin/ui";
import type { ReferenceSettings } from "@/components/admin/types";
import {
  downloadFile,
  referenceToTypeScript,
} from "@/components/admin/store";
import { formatCurrency } from "@/lib/format";
import { Check, Reset } from "@/components/ui/icons";

export function ReferencePanel() {
  const { store, updateSettings, notify, copyText } = useAdmin();
  const [reference, setReference] = useState<ReferenceSettings>(() =>
    JSON.parse(JSON.stringify(store.settings.reference)) as ReferenceSettings,
  );
  const [saved, setSaved] = useState(true);

  const update = (patch: Partial<ReferenceSettings>) => {
    setReference((previous) => ({ ...previous, ...patch }));
    setSaved(false);
  };

  const save = () => {
    updateSettings("reference", reference);
    setSaved(true);
    notify("Reference values saved to the local working copy.");
  };

  const discard = () => {
    setReference(JSON.parse(JSON.stringify(store.settings.reference)) as ReferenceSettings);
    setSaved(true);
  };

  const copyTs = async () => {
    await copyText(referenceToTypeScript(reference), "ukReference copied as TypeScript.");
  };

  const downloadTs = () => {
    downloadFile("ukReference.ts", referenceToTypeScript(reference), "text/typescript");
    notify("Downloaded ukReference.ts.");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-graphite">
          UK figures used as defaults in the public calculators. Every field is editable there, so
          these are starting points, not quotations.
        </p>
        <div className="flex flex-wrap gap-2">
          {!saved ? (
            <Button variant="ghost" onClick={discard}>
              <Reset className="h-3.5 w-3.5" /> Discard
            </Button>
          ) : null}
          <Button variant="secondary" onClick={copyTs}>
            Copy ukReference.ts
          </Button>
          <Button variant="primary" onClick={save} disabled={saved}>
            <Check className="h-4 w-4" /> {saved ? "Saved" : "Save reference values"}
          </Button>
        </div>
      </div>

      <InlineNotice tone="warning" title="Dated figures, editable by the reader">
        Record where each number came from and when it was checked. Never present an average or a
        cap as the price every driver pays: pump prices vary by forecourt, the energy cap is an
        average unit rate, and vehicle tax depends on registration date and list price.
      </InlineNotice>

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Fuel and energy">
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberField
                id="reference-petrol"
                label="Petrol"
                suffix="p/litre"
                step={0.1}
                value={reference.petrolPpl}
                onChange={(value) => update({ petrolPpl: value })}
              />
              <NumberField
                id="reference-diesel"
                label="Diesel"
                suffix="p/litre"
                step={0.1}
                value={reference.dieselPpl}
                onChange={(value) => update({ dieselPpl: value })}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <NumberField
                id="reference-electricity"
                label="Home electricity"
                suffix="p/kWh"
                step={0.01}
                value={reference.electricityPpkwh}
                onChange={(value) => update({ electricityPpkwh: value })}
              />
              <NumberField
                id="reference-rapid"
                label="Public rapid charging"
                suffix="p/kWh"
                step={1}
                value={reference.publicRapidPpkwh}
                onChange={(value) => update({ publicRapidPpkwh: value })}
              />
            </div>
            <TextField
              id="reference-lastChecked"
              label="Last checked"
              value={reference.lastChecked}
              onChange={(value) => update({ lastChecked: value })}
              hint="Free text, e.g. 7 December 2026"
            />
            <TextAreaField
              id="reference-fuelSources"
              label="Fuel source note"
              value={reference.fuelSources}
              onChange={(value) => update({ fuelSources: value })}
              rows={3}
            />
            <TextAreaField
              id="reference-electricitySource"
              label="Electricity source note"
              value={reference.electricitySource}
              onChange={(value) => update({ electricitySource: value })}
              rows={3}
            />
          </div>
        </Panel>

        <div className="space-y-4">
          <Panel title="Vehicle tax and MOT">
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <NumberField
                  id="reference-ved"
                  label="VED standard rate"
                  prefix="£"
                  value={reference.vedStandard}
                  onChange={(value) => update({ vedStandard: value })}
                />
                <NumberField
                  id="reference-ved-supplement"
                  label="Expensive-car supplement"
                  prefix="£"
                  value={reference.vedExpensiveSupplement}
                  onChange={(value) => update({ vedExpensiveSupplement: value })}
                />
              </div>
              <NumberField
                id="reference-mot"
                label="Maximum MOT fee"
                prefix="£"
                step={0.01}
                value={reference.motMaxFee}
                onChange={(value) => update({ motMaxFee: value })}
                hint="DVSA maximum for a car test"
              />
              <TextAreaField
                id="reference-vedSource"
                label="VED source note"
                value={reference.vedSource}
                onChange={(value) => update({ vedSource: value })}
                rows={3}
              />
              <TextAreaField
                id="reference-motSource"
                label="MOT source note"
                value={reference.motSource}
                onChange={(value) => update({ motSource: value })}
                rows={2}
              />
            </div>
          </Panel>

          <Panel title="Reader-facing summary">
            <dl className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <dt className="text-graphite">Petrol</dt>
                <dd className="mt-0.5 font-mono text-ink">{reference.petrolPpl}p/L</dd>
              </div>
              <div>
                <dt className="text-graphite">Diesel</dt>
                <dd className="mt-0.5 font-mono text-ink">{reference.dieselPpl}p/L</dd>
              </div>
              <div>
                <dt className="text-graphite">Electricity</dt>
                <dd className="mt-0.5 font-mono text-ink">{reference.electricityPpkwh}p/kWh</dd>
              </div>
              <div>
                <dt className="text-graphite">VED</dt>
                <dd className="mt-0.5 font-mono text-ink">{formatCurrency(reference.vedStandard)}</dd>
              </div>
              <div>
                <dt className="text-graphite">MOT max</dt>
                <dd className="mt-0.5 font-mono text-ink">
                  {formatCurrency(reference.motMaxFee, { decimals: 2 })}
                </dd>
              </div>
              <div>
                <dt className="text-graphite">Checked</dt>
                <dd className="mt-0.5 text-ink">{reference.lastChecked}</dd>
              </div>
            </dl>
            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="secondary" onClick={copyTs}>
                Copy TS
              </Button>
              <Button size="sm" variant="secondary" onClick={downloadTs}>
                Download .ts
              </Button>
            </div>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">
              Downloading replaces <code className="font-mono">ukReference</code> in{" "}
              <code className="font-mono">lib/site.ts</code> when a developer applies it. Saving
              here does not change the public calculators.
            </p>
          </Panel>
        </div>
      </div>
    </div>
  );
}
