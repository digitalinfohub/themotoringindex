"use client";

import { useMemo, useState } from "react";
import {
  NumberField,
  RangeField,
  SelectField,
  ResetButton,
} from "@/components/tools/fields";
import {
  ResultHero,
  ResultPanel,
  ResultRows,
  StatGrid,
  ToolNote,
} from "@/components/tools/results";
import { formatCurrency, formatNumber } from "@/lib/format";
import { ukReference } from "@/lib/site";

type ChargerMode = "home" | "ac" | "rapid";

const defaults = {
  battery: 64,
  start: 20,
  target: 80,
  efficiency: 3.8,
  loss: 10,
  mode: "home" as ChargerMode,
  homePrice: ukReference.electricityPpkwh,
  acPrice: 59,
  rapidPrice: ukReference.publicRapidPpkwh,
};

const chargerOptions = [
  { value: "home", label: "Home charger (7 kW)" },
  { value: "ac", label: "Public AC (22 kW)" },
  { value: "rapid", label: "Public rapid DC" },
];

export function EvChargingCalculator() {
  const [battery, setBattery] = useState<number>(defaults.battery);
  const [start, setStart] = useState<number>(defaults.start);
  const [target, setTarget] = useState<number>(defaults.target);
  const [efficiency, setEfficiency] = useState<number>(defaults.efficiency);
  const [loss, setLoss] = useState<number>(defaults.loss);
  const [mode, setMode] = useState<ChargerMode>(defaults.mode);
  const [homePrice, setHomePrice] = useState<number>(defaults.homePrice);
  const [acPrice, setAcPrice] = useState<number>(defaults.acPrice);
  const [rapidPrice, setRapidPrice] = useState<number>(defaults.rapidPrice);

  const result = useMemo(() => {
    const capacity = Math.max(0, battery);
    const startPercent = Math.min(100, Math.max(0, start));
    const targetPercent = Math.min(100, Math.max(0, target));
    const chargePercent = Math.max(0, targetPercent - startPercent);
    const lossPercent = Math.min(60, Math.max(0, loss));
    const milesPerKwh = Math.max(0.1, efficiency);

    const batteryEnergy = capacity * (chargePercent / 100);
    const gridEnergy = batteryEnergy * (1 + lossPercent / 100);
    const rangeAdded = batteryEnergy * milesPerKwh;

    const selectedPrice =
      mode === "home"
        ? Math.max(0, homePrice)
        : mode === "ac"
          ? Math.max(0, acPrice)
          : Math.max(0, rapidPrice);

    const cost = gridEnergy * (selectedPrice / 100);
    const costPerMile = rangeAdded > 0 ? cost / rangeAdded : 0;
    const fullChargeGrid = capacity * (1 + lossPercent / 100);
    const fullChargeCost = fullChargeGrid * (selectedPrice / 100);
    const fullRange = capacity * milesPerKwh;

    const publicLabel =
      mode === "rapid"
        ? "Public rapid DC"
        : mode === "ac"
          ? "Public AC (22 kW)"
          : "Public rapid DC";
    const publicPrice =
      mode === "ac" ? Math.max(0, acPrice) : Math.max(0, rapidPrice);
    const homeCost = gridEnergy * (Math.max(0, homePrice) / 100);
    const publicCost = gridEnergy * (publicPrice / 100);
    const difference = publicCost - homeCost;

    const priceLabel =
      mode === "home"
        ? "Home electricity price"
        : mode === "ac"
          ? "Public AC price"
          : "Rapid DC price";

    return {
      capacity,
      chargePercent,
      batteryEnergy,
      gridEnergy,
      rangeAdded,
      selectedPrice,
      cost,
      costPerMile,
      fullChargeCost,
      fullRange,
      homeCost,
      publicCost,
      publicPrice,
      publicLabel,
      difference,
      priceLabel,
      valid: capacity > 0 && chargePercent > 0,
    };
  }, [
    battery,
    start,
    target,
    efficiency,
    loss,
    mode,
    homePrice,
    acPrice,
    rapidPrice,
  ]);

  const reset = () => {
    setBattery(defaults.battery);
    setStart(defaults.start);
    setTarget(defaults.target);
    setEfficiency(defaults.efficiency);
    setLoss(defaults.loss);
    setMode(defaults.mode);
    setHomePrice(defaults.homePrice);
    setAcPrice(defaults.acPrice);
    setRapidPrice(defaults.rapidPrice);
  };

  const priceValue =
    mode === "home" ? homePrice : mode === "ac" ? acPrice : rapidPrice;
  const setPrice =
    mode === "home" ? setHomePrice : mode === "ac" ? setAcPrice : setRapidPrice;

  const clampedStart = Math.min(100, Math.max(0, start));
  const clampedTarget = Math.min(100, Math.max(0, target));
  const addedWidth = Math.max(0, clampedTarget - clampedStart);

  return (
    <div>
      <p className="sr-only" role="status" aria-live="polite">
        {result.valid
          ? `This charge adds ${formatNumber(result.batteryEnergy, 1)} kilowatt hours to the battery and costs about ${formatCurrency(result.cost)}.`
          : "Set a target charge above the starting charge to see a cost."}
      </p>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Your charging session</p>
            <ResetButton onClick={reset} />
          </div>

          <div className="space-y-7">
            <section aria-labelledby="ev-battery">
              <h2
                id="ev-battery"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Battery and charge window
              </h2>
              <div className="space-y-5">
                <NumberField
                  label="Usable battery capacity"
                  value={battery}
                  onChange={setBattery}
                  min={10}
                  max={150}
                  step={1}
                  suffix="kWh"
                  hint="Use the usable capacity where the manufacturer publishes it, rather than the gross pack size."
                />
                <div className="grid grid-cols-2 gap-x-5">
                  <RangeField
                    label="Starting charge"
                    value={start}
                    onChange={setStart}
                    min={0}
                    max={100}
                    step={5}
                    format={(value) => `${value}%`}
                  />
                  <RangeField
                    label="Target charge"
                    value={target}
                    onChange={setTarget}
                    min={0}
                    max={100}
                    step={5}
                    format={(value) => `${value}%`}
                  />
                </div>
                <div>
                  <div
                    className="relative h-2.5 w-full overflow-hidden bg-ink/10"
                    aria-hidden="true"
                  >
                    <div
                      className="absolute inset-y-0 left-0 bg-ink/25"
                      style={{ width: `${clampedStart}%` }}
                    />
                    <div
                      className="absolute inset-y-0 bg-accent"
                      style={{
                        left: `${clampedStart}%`,
                        width: `${addedWidth}%`,
                      }}
                    />
                  </div>
                  <p className="mt-2 text-xs text-graphite">
                    {clampedStart}% to {clampedTarget}% adds{" "}
                    <strong className="font-medium text-ink">
                      {formatNumber(result.batteryEnergy, 1)} kWh
                    </strong>{" "}
                    to the battery.
                  </p>
                  {clampedTarget <= clampedStart ? (
                    <p className="mt-1 text-xs font-medium text-accent-deep">
                      Set the target above the starting charge to calculate a session.
                    </p>
                  ) : null}
                </div>
              </div>
            </section>

            <section
              aria-labelledby="ev-efficiency"
              className="border-t border-line pt-6"
            >
              <h2
                id="ev-efficiency"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Efficiency and losses
              </h2>
              <div className="grid grid-cols-2 gap-x-5">
                <NumberField
                  label="Real-world efficiency"
                  value={efficiency}
                  onChange={setEfficiency}
                  min={0.5}
                  max={8}
                  step={0.1}
                  suffix="mi/kWh"
                  hint="Your own average, not the WLTP figure."
                />
                <NumberField
                  label="Charging losses"
                  value={loss}
                  onChange={setLoss}
                  min={0}
                  max={40}
                  step={1}
                  suffix="%"
                  hint="Energy lost in the cable, charger and battery. 10% is a common starting point."
                />
              </div>
            </section>

            <section
              aria-labelledby="ev-charger"
              className="border-t border-line pt-6"
            >
              <h2
                id="ev-charger"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Charger and price
              </h2>
              <div className="space-y-5">
                <SelectField
                  label="Where you charge"
                  value={mode}
                  onChange={(value) => setMode(value as ChargerMode)}
                  options={chargerOptions}
                  hint="Charging speed affects convenience and often the price, not the amount of energy in the battery."
                />
                <NumberField
                  label={result.priceLabel}
                  value={priceValue}
                  onChange={setPrice}
                  min={0}
                  max={150}
                  step={0.1}
                  suffix="p/kWh"
                  hint={
                    mode === "home"
                      ? "Ofgem price-cap average for October to December 2026 is 26.32p/kWh. Off-peak tariffs can be lower."
                      : "An editable illustrative rate. Public prices vary by network, speed, location and payment method."
                  }
                />
              </div>
            </section>
          </div>

          <p className="mt-6 border-t border-line pt-3 text-[0.625rem] leading-relaxed text-graphite">
            Reference electricity price last checked {ukReference.lastChecked}. Public charging
            rates differ between networks and are not published as a single national price; the
            public rates here are starting assumptions, not quotes.
          </p>
        </div>

        <div className="space-y-5">
          <ResultPanel>
            <ResultHero
              label="Estimated cost for this charge"
              value={result.valid ? formatCurrency(result.cost) : "—"}
              suffix={result.valid ? "for the session" : undefined}
              note={
                result.valid
                  ? `${formatNumber(result.gridEnergy, 1)} kWh drawn from the grid at ${formatNumber(
                      result.selectedPrice,
                      1,
                    )}p/kWh, including ${formatNumber(loss, 0)}% charging losses.`
                  : "Set a target charge above the starting charge to see a cost."
              }
            />
            <ResultRows
              className="mt-6"
              rows={[
                {
                  label: "Energy added to battery",
                  value: result.valid
                    ? `${formatNumber(result.batteryEnergy, 1)} kWh`
                    : "—",
                },
                {
                  label: "Energy drawn from the grid",
                  value: result.valid
                    ? `${formatNumber(result.gridEnergy, 1)} kWh`
                    : "—",
                },
                {
                  label: "Estimated range added",
                  value: result.valid
                    ? `${formatNumber(result.rangeAdded)} miles`
                    : "—",
                },
                {
                  label: "Cost per mile",
                  value:
                    result.valid && result.costPerMile > 0
                      ? `${formatNumber(result.costPerMile * 100, 1)}p`
                      : "—",
                  emphasis: true,
                },
              ]}
            />
            <ToolNote tone="dark">
              Real-world efficiency, temperature, battery condition and charging losses all move
              the result. This is an estimate, not a bill or a network quotation.
            </ToolNote>
          </ResultPanel>

          <div className="border border-line bg-white">
            <div className="flex items-baseline justify-between gap-4 border-b border-line p-5">
              <div>
                <p className="eyebrow">The same electrons</p>
                <h2 className="mt-1 text-lg font-semibold">Home vs public</h2>
              </div>
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite">
                {formatNumber(result.gridEnergy, 1)} kWh
              </p>
            </div>
            <div className="grid grid-cols-2 gap-px border-b border-line bg-line">
              <div className="bg-paper p-5">
                <p className="meta mb-1">Home (7 kW)</p>
                <p className="text-2xl font-semibold tabular-nums text-ink">
                  {formatCurrency(result.homeCost)}
                </p>
                <p className="mt-1 text-[0.6875rem] text-graphite">
                  at {formatNumber(homePrice, 1)}p/kWh
                </p>
              </div>
              <div className="bg-paper p-5">
                <p className="meta mb-1">{result.publicLabel}</p>
                <p className="text-2xl font-semibold tabular-nums text-ink">
                  {formatCurrency(result.publicCost)}
                </p>
                <p className="mt-1 text-[0.6875rem] text-graphite">
                  at {formatNumber(result.publicPrice, 1)}p/kWh
                </p>
              </div>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-graphite">
                {result.difference > 0 ? (
                  <>
                    Public charging costs about{" "}
                    <strong className="text-ink">
                      {formatCurrency(result.difference)}
                    </strong>{" "}
                    more for this session than charging at home.
                  </>
                ) : result.difference < 0 ? (
                  <>
                    The public rate you entered is{" "}
                    <strong className="text-ink">
                      {formatCurrency(Math.abs(result.difference))}
                    </strong>{" "}
                    cheaper for this session than the home rate.
                  </>
                ) : (
                  "The two rates produce the same cost for this session."
                )}
              </p>
              <p className="mt-2 text-[0.6875rem] leading-relaxed text-graphite">
                Public rates are editable assumptions. Networks can price per kWh or per minute,
                and rapid chargers usually cost more than home charging; idle fees and parking
                charges are not included.
              </p>
            </div>
          </div>

          <StatGrid
            items={[
              {
                label: "Cost per 100 miles",
                value:
                  result.valid && result.costPerMile > 0
                    ? formatCurrency(result.costPerMile * 100, { decimals: 2 })
                    : "—",
                note: "At the selected price",
              },
              {
                label: "0–100% charge cost",
                value: result.capacity > 0 ? formatCurrency(result.fullChargeCost, { decimals: 2 }) : "—",
                note: "Including charging losses",
              },
              {
                label: "Full-battery range",
                value:
                  result.capacity > 0
                    ? `${formatNumber(result.fullRange)} mi`
                    : "—",
                note: "At your real-world efficiency",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
