"use client";

import { useMemo, useState } from "react";
import { useAdmin } from "@/components/admin/context";
import {
  Button,
  InlineNotice,
  NumberField,
  Panel,
  SearchInput,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/admin/ui";
import { formatCurrency, formatNumber } from "@/lib/format";
import { withBasePath } from "@/lib/paths";
import { validateVehicle, type FieldErrors } from "@/components/admin/store";
import type { Vehicle } from "@/lib/content/types";
import { ArrowRight, Reset } from "@/components/ui/icons";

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

export function VehiclesPanel() {
  const { store, updateVehicle, resetVehicle, notify, seed } = useAdmin();
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(store.vehicles[0]?.id ?? "");
  const [draft, setDraft] = useState<Vehicle | null>(
    store.vehicles[0] ? { ...store.vehicles[0] } : null,
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return store.vehicles.filter(
      (vehicle) =>
        !query ||
        `${vehicle.manufacturer} ${vehicle.model} ${vehicle.variant} ${vehicle.bodyType} ${vehicle.fuelType}`
          .toLowerCase()
          .includes(query),
    );
  }, [store.vehicles, search]);

  const select = (vehicle: Vehicle) => {
    setSelectedId(vehicle.id);
    setDraft({ ...vehicle });
    setErrors({});
  };

  const update = (patch: Partial<Vehicle>) =>
    setDraft((previous) => (previous ? { ...previous, ...patch } : previous));

  const save = () => {
    if (!draft) return;
    const errorsFound = validateVehicle(draft);
    if (Object.keys(errorsFound).length) {
      setErrors(errorsFound);
      notify("The vehicle record needs attention before saving.", "error");
      return;
    }
    setSaving(true);
    updateVehicle(draft);
    notify(`${draft.manufacturer} ${draft.model} saved to the local working copy.`);
    setSaving(false);
  };

  const revert = () => {
    if (!draft) return;
    resetVehicle(draft.id);
    const original = seed.vehicles.find((vehicle) => vehicle.id === draft.id);
    if (original) setDraft({ ...original });
    notify("Vehicle restored from the published reference catalogue.", "info");
  };

  return (
    <div className="space-y-4">
      <InlineNotice tone="warning" title="Reference data, not live stock">
        This catalogue is a research reference of manufacturer-published figures, not dealer
        stock, availability or live pricing. Any production integration should replace it with a
        licensed vehicle-data feed and record its provenance. Edits here remain in this browser
        until exported and committed.
      </InlineNotice>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
        <div className="space-y-3">
          <Panel bodyClassName="p-3">
            <SearchInput
              value={search}
              onChange={setSearch}
              label="Search vehicles"
              placeholder="Search the 28 reference vehicles"
            />
            <p className="mt-2 text-[0.6875rem] text-graphite">
              {formatNumber(filtered.length)} of {formatNumber(store.vehicles.length)} vehicles
            </p>
          </Panel>

          <div className="max-h-[720px] overflow-y-auto border border-line bg-paper">
            <ul className="divide-y divide-line">
              {filtered.map((vehicle) => {
                const active = vehicle.id === selectedId;
                return (
                  <li key={vehicle.id}>
                    <button
                      type="button"
                      onClick={() => select(vehicle)}
                      aria-pressed={active}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors ${
                        active ? "bg-paper-deep/70" : "hover:bg-white/70"
                      }`}
                    >
                      <div className="h-10 w-14 shrink-0 overflow-hidden bg-fog">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={withBasePath(vehicle.image)}
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[0.8125rem] font-medium text-ink">
                          {vehicle.manufacturer} {vehicle.model}
                        </p>
                        <p className="truncate text-[0.625rem] text-graphite">
                          {vehicle.variant} · {vehicle.fuelType}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[0.6875rem] tabular-nums text-ink">
                        {formatCurrency(vehicle.priceFrom)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {draft ? (
          <div className="space-y-4">
            <Panel
              title="Vehicle record"
              description="Edits are saved to the local working copy, not the public catalogue."
              actions={
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={revert}>
                    <Reset className="h-3.5 w-3.5" /> Revert
                  </Button>
                  <Button size="sm" variant="primary" onClick={save} disabled={saving}>
                    {saving ? "Saving…" : "Save vehicle"}
                  </Button>
                </div>
              }
            >
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <TextField
                    id="vehicle-manufacturer"
                    label="Manufacturer"
                    required
                    value={draft.manufacturer}
                    onChange={(value) => update({ manufacturer: value })}
                    error={errors.manufacturer}
                  />
                  <TextField
                    id="vehicle-model"
                    label="Model"
                    required
                    value={draft.model}
                    onChange={(value) => update({ model: value })}
                    error={errors.model}
                  />
                </div>
                <TextField
                  id="vehicle-variant"
                  label="Variant"
                  required
                  value={draft.variant}
                  onChange={(value) => update({ variant: value })}
                  error={errors.variant}
                />
                <div className="grid gap-3 sm:grid-cols-3">
                  <NumberField
                    id="vehicle-priceFrom"
                    label="Price from"
                    prefix="£"
                    value={draft.priceFrom}
                    onChange={(value) => update({ priceFrom: value })}
                    error={errors.priceFrom}
                    step={100}
                  />
                  <NumberField
                    id="vehicle-powerHp"
                    label="Power"
                    suffix="hp"
                    value={draft.powerHp}
                    onChange={(value) => update({ powerHp: value })}
                    error={errors.powerHp}
                  />
                  <NumberField
                    id="vehicle-year"
                    label="Model year"
                    value={draft.year}
                    onChange={(value) => update({ year: value })}
                    min={2000}
                    max={2100}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <NumberField
                    id="vehicle-zeroTo62"
                    label="0–62 mph"
                    suffix="s"
                    value={draft.zeroTo62 ?? 0}
                    onChange={(value) => update({ zeroTo62: value || null })}
                    step={0.1}
                  />
                  <NumberField
                    id="vehicle-bootLitres"
                    label="Boot"
                    suffix="L"
                    value={draft.bootLitres}
                    onChange={(value) => update({ bootLitres: value })}
                    error={errors.bootLitres}
                  />
                  <NumberField
                    id="vehicle-seats"
                    label="Seats"
                    value={draft.seats}
                    onChange={(value) => update({ seats: value })}
                    error={errors.seats}
                    min={1}
                    max={9}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <SelectField
                    id="vehicle-fuelType"
                    label="Fuel type"
                    value={draft.fuelType}
                    onChange={(value) => update({ fuelType: value as Vehicle["fuelType"] })}
                    options={["Petrol", "Diesel", "Hybrid", "Plug-in hybrid", "Electric"].map(
                      (fuel) => ({ value: fuel, label: fuel }),
                    )}
                  />
                  <SelectField
                    id="vehicle-transmission"
                    label="Transmission"
                    value={draft.transmission}
                    onChange={(value) =>
                      update({ transmission: value as Vehicle["transmission"] })
                    }
                    options={[
                      { value: "Manual", label: "Manual" },
                      { value: "Automatic", label: "Automatic" },
                    ]}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <NumberField
                    id="vehicle-rangeMiles"
                    label="Electric range"
                    suffix="mi"
                    value={draft.rangeMiles ?? 0}
                    onChange={(value) => update({ rangeMiles: value || null })}
                  />
                  <NumberField
                    id="vehicle-batteryKwh"
                    label="Battery"
                    suffix="kWh"
                    value={draft.batteryKwh ?? 0}
                    onChange={(value) => update({ batteryKwh: value || null })}
                    step={0.1}
                  />
                  <NumberField
                    id="vehicle-economyMpg"
                    label="Economy"
                    suffix="mpg"
                    value={draft.economyMpg ?? 0}
                    onChange={(value) => update({ economyMpg: value || null })}
                    step={0.1}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <NumberField
                    id="vehicle-warrantyYears"
                    label="Warranty years"
                    value={draft.warrantyYears}
                    onChange={(value) => update({ warrantyYears: value })}
                    min={0}
                    max={15}
                  />
                  <NumberField
                    id="vehicle-warrantyMiles"
                    label="Warranty miles"
                    value={draft.warrantyMiles}
                    onChange={(value) => update({ warrantyMiles: value })}
                    step={1000}
                  />
                  <NumberField
                    id="vehicle-co2"
                    label="CO₂"
                    suffix="g/km"
                    value={draft.co2}
                    onChange={(value) => update({ co2: value })}
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <SelectField
                    id="vehicle-size"
                    label="Size"
                    value={draft.size}
                    onChange={(value) => update({ size: value as Vehicle["size"] })}
                    options={["Small", "Medium", "Large"].map((size) => ({
                      value: size,
                      label: size,
                    }))}
                  />
                  <SelectField
                    id="vehicle-availability"
                    label="Availability"
                    value={draft.availability}
                    onChange={(value) =>
                      update({ availability: value as Vehicle["availability"] })
                    }
                    options={["New", "Used", "New & used"].map((option) => ({
                      value: option,
                      label: option,
                    }))}
                  />
                </div>
                <TextAreaField
                  id="vehicle-summary"
                  label="Summary"
                  required
                  value={draft.summary}
                  onChange={(value) => update({ summary: value })}
                  error={errors.summary}
                  rows={3}
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <TextField
                    id="vehicle-reviewSlug"
                    label="Review slug"
                    mono
                    value={draft.reviewSlug ?? ""}
                    onChange={(value) => update({ reviewSlug: value || undefined })}
                    hint="e.g. mg4-ev-review"
                  />
                  <SelectField
                    id="vehicle-imageLibrary"
                    label="Image library"
                    value={IMAGE_LIBRARY.includes(draft.image) ? draft.image : ""}
                    onChange={(value) => value && update({ image: value })}
                    options={[
                      { value: "", label: "Keep current path" },
                      ...IMAGE_LIBRARY.map((path) => ({ value: path, label: path })),
                    ]}
                  />
                </div>
                <TextField
                  id="vehicle-image"
                  label="Image path"
                  mono
                  value={draft.image}
                  onChange={(value) => update({ image: value })}
                />
                <TextAreaField
                  id="vehicle-imageAlt"
                  label="Image alt text"
                  required
                  value={draft.imageAlt}
                  onChange={(value) => update({ imageAlt: value })}
                  error={errors.imageAlt}
                  rows={2}
                />
              </div>
            </Panel>
            <p className="flex items-center justify-between gap-3 text-[0.6875rem] text-graphite">
              <span>
                Last updated locally. Public pages use the committed catalogue until the content
                pipeline is rebuilt.
              </span>
              <button
                type="button"
                onClick={() => setDraft(null)}
                className="inline-flex shrink-0 items-center gap-1 underline decoration-line underline-offset-4 hover:text-accent"
              >
                Close editor <ArrowRight className="h-3 w-3" />
              </button>
            </p>
          </div>
        ) : (
          <Panel title="Select a vehicle">
            <p className="text-sm text-graphite">
              Choose a vehicle from the list to edit its reference data.
            </p>
          </Panel>
        )}
      </div>
    </div>
  );
}
