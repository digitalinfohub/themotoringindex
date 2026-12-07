"use client";

import { useMemo, useState } from "react";
import {
  NumberField,
  RangeField,
  SelectField,
  ResetButton,
} from "@/components/tools/fields";
import {
  BreakdownBar,
  ResultHero,
  ResultPanel,
  ResultRows,
  ToolNote,
} from "@/components/tools/results";
import { formatCurrency, formatNumber } from "@/lib/format";
import { ukReference } from "@/lib/site";

type FuelKey = "petrol" | "diesel" | "hybrid" | "electric";

const defaults = {
  mileage: 10000,
  fuel: "petrol",
  mpg: 45,
  miPerKwh: 3.8,
  petrolPrice: ukReference.petrolPpl,
  dieselPrice: ukReference.dieselPpl,
  electricityPrice: ukReference.electricityPpkwh,
  tax: ukReference.vedStandard,
  insurance: 650,
  servicing: 350,
  mot: ukReference.motMaxFee,
  tyres: 200,
  parking: 120,
  breakdown: 60,
  repairs: 300,
  other: 100,
  financeMonthly: 0,
};

const fuelOptions = [
  { value: "petrol", label: "Petrol" },
  { value: "diesel", label: "Diesel" },
  { value: "hybrid", label: "Hybrid (petrol)" },
  { value: "electric", label: "Electric" },
];

const LITRES_PER_IMPERIAL_GALLON = 4.54609;

export function RunningCostCalculator() {
  const [mileage, setMileage] = useState<number>(defaults.mileage);
  const [fuel, setFuel] = useState<string>(defaults.fuel);
  const [mpg, setMpg] = useState<number>(defaults.mpg);
  const [miPerKwh, setMiPerKwh] = useState<number>(defaults.miPerKwh);
  const [petrolPrice, setPetrolPrice] = useState<number>(defaults.petrolPrice);
  const [dieselPrice, setDieselPrice] = useState<number>(defaults.dieselPrice);
  const [electricityPrice, setElectricityPrice] = useState<number>(
    defaults.electricityPrice,
  );
  const [tax, setTax] = useState<number>(defaults.tax);
  const [insurance, setInsurance] = useState<number>(defaults.insurance);
  const [servicing, setServicing] = useState<number>(defaults.servicing);
  const [mot, setMot] = useState<number>(defaults.mot);
  const [tyres, setTyres] = useState<number>(defaults.tyres);
  const [parking, setParking] = useState<number>(defaults.parking);
  const [breakdown, setBreakdown] = useState<number>(defaults.breakdown);
  const [repairs, setRepairs] = useState<number>(defaults.repairs);
  const [other, setOther] = useState<number>(defaults.other);
  const [financeMonthly, setFinanceMonthly] = useState<number>(
    defaults.financeMonthly,
  );

  const fuelKey = fuel as FuelKey;
  const isElectric = fuelKey === "electric";
  const energyLabel = isElectric ? "Electricity" : "Fuel";

  const result = useMemo(() => {
    const driven = Math.max(0, mileage);
    const price = Math.max(
      0,
      isElectric
        ? electricityPrice
        : fuelKey === "diesel"
          ? dieselPrice
          : petrolPrice,
    );
    const economy = Math.max(
      0.1,
      isElectric ? miPerKwh : mpg,
    );

    const energyCost = isElectric
      ? (driven / economy) * (price / 100)
      : (driven / economy) *
        LITRES_PER_IMPERIAL_GALLON *
        (price / 100);

    const annualInsurance = Math.max(0, insurance);
    const annualTax = Math.max(0, tax);
    const annualServicing = Math.max(0, servicing);
    const annualMot = Math.max(0, mot);
    const annualTyres = Math.max(0, tyres);
    const annualParking = Math.max(0, parking);
    const annualBreakdown = Math.max(0, breakdown);
    const annualRepairs = Math.max(0, repairs);
    const annualOther = Math.max(0, other);
    const annualFinance = Math.max(0, financeMonthly) * 12;

    const categories = [
      {
        label: energyLabel,
        value: energyCost,
        color: "#C2462B",
      },
      { label: "Insurance", value: annualInsurance, color: "#1F4D3A" },
      { label: "Vehicle tax", value: annualTax, color: "#565A61" },
      {
        label: "Servicing & MOT",
        value: annualServicing + annualMot,
        color: "#E87255",
      },
      { label: "Tyres", value: annualTyres, color: "#8A8E95" },
      { label: "Parking & permits", value: annualParking, color: "#C9A227" },
      { label: "Breakdown cover", value: annualBreakdown, color: "#2F5D5B" },
      { label: "Repairs contingency", value: annualRepairs, color: "#6B4E3D" },
      { label: "Other costs", value: annualOther, color: "#C9C3B6" },
      ...(annualFinance > 0
        ? [{ label: "Finance", value: annualFinance, color: "#121316" }]
        : []),
    ].filter((category) => category.value > 0);

    const annualTotal = categories.reduce(
      (sum, category) => sum + category.value,
      0,
    );
    const monthlyTotal = annualTotal / 12;
    const costPerMile = driven > 0 ? annualTotal / driven : 0;
    const energyShare = annualTotal > 0 ? (energyCost / annualTotal) * 100 : 0;

    return {
      driven,
      energyCost,
      categories,
      annualTotal,
      monthlyTotal,
      costPerMile,
      energyShare,
      annualFinance,
      hasFinance: annualFinance > 0,
    };
  }, [
    mileage,
    isElectric,
    fuelKey,
    mpg,
    miPerKwh,
    petrolPrice,
    dieselPrice,
    electricityPrice,
    tax,
    insurance,
    servicing,
    mot,
    tyres,
    parking,
    breakdown,
    repairs,
    other,
    financeMonthly,
    energyLabel,
  ]);

  const reset = () => {
    setMileage(defaults.mileage);
    setFuel(defaults.fuel);
    setMpg(defaults.mpg);
    setMiPerKwh(defaults.miPerKwh);
    setPetrolPrice(defaults.petrolPrice);
    setDieselPrice(defaults.dieselPrice);
    setElectricityPrice(defaults.electricityPrice);
    setTax(defaults.tax);
    setInsurance(defaults.insurance);
    setServicing(defaults.servicing);
    setMot(defaults.mot);
    setTyres(defaults.tyres);
    setParking(defaults.parking);
    setBreakdown(defaults.breakdown);
    setRepairs(defaults.repairs);
    setOther(defaults.other);
    setFinanceMonthly(defaults.financeMonthly);
  };

  const priceValue = isElectric
    ? electricityPrice
    : fuelKey === "diesel"
      ? dieselPrice
      : petrolPrice;
  const setPrice = isElectric
    ? setElectricityPrice
    : fuelKey === "diesel"
      ? setDieselPrice
      : setPetrolPrice;
  const economyValue = isElectric ? miPerKwh : mpg;
  const setEconomy = isElectric ? setMiPerKwh : setMpg;

  return (
    <div>
      <p className="sr-only" role="status" aria-live="polite">
        {result.driven > 0
          ? `Estimated running cost ${formatCurrency(result.annualTotal)} a year, or ${formatCurrency(result.monthlyTotal)} a month.`
          : "Enter an annual mileage to see an estimate."}
      </p>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-10">
        <div className="border border-line bg-white p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <p className="eyebrow">Your car and costs</p>
            <ResetButton onClick={reset} />
          </div>

          <div className="space-y-7">
            <section aria-labelledby="running-driving">
              <h2
                id="running-driving"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Driving and energy
              </h2>
              <div className="space-y-5">
                <RangeField
                  label="Annual mileage"
                  value={mileage}
                  onChange={setMileage}
                  min={1000}
                  max={40000}
                  step={500}
                  format={(value) => `${formatNumber(value)} miles`}
                  hint="Your best estimate of a typical year, including commuting and leisure."
                />
                <SelectField
                  label="Fuel type"
                  value={fuel}
                  onChange={setFuel}
                  options={fuelOptions}
                  hint="A hybrid uses the petrol price and your real-world mpg."
                />
                <div className="grid grid-cols-2 gap-x-5">
                  <NumberField
                    label={isElectric ? "Efficiency" : "Fuel economy"}
                    value={economyValue}
                    onChange={setEconomy}
                    min={isElectric ? 0.5 : 5}
                    max={isElectric ? 10 : 120}
                    step={isElectric ? 0.1 : 0.5}
                    suffix={isElectric ? "mi/kWh" : "mpg"}
                    hint={
                      isElectric
                        ? "Real-world miles per kWh, not the official figure."
                        : "Use your own average rather than the brochure figure."
                    }
                  />
                  <NumberField
                    label={
                      isElectric
                        ? "Electricity price"
                        : fuelKey === "diesel"
                          ? "Diesel price"
                          : "Petrol price"
                    }
                    value={priceValue}
                    onChange={setPrice}
                    min={0}
                    max={isElectric ? 150 : 400}
                    step={0.1}
                    suffix={isElectric ? "p/kWh" : "p/litre"}
                    hint={
                      isElectric
                        ? "Home rate, including charging losses if you wish."
                        : "Pump price you actually pay."
                    }
                  />
                </div>
              </div>
            </section>

            <section
              aria-labelledby="running-annual"
              className="border-t border-line pt-6"
            >
              <h2
                id="running-annual"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Annual fixed and variable costs
              </h2>
              <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                <NumberField
                  label="Vehicle tax"
                  value={tax}
                  onChange={setTax}
                  prefix="£"
                  min={0}
                  step={5}
                  hint="2026/27 standard rate is £200 for most cars registered after April 2017."
                />
                <NumberField
                  label="Insurance"
                  value={insurance}
                  onChange={setInsurance}
                  prefix="£"
                  min={0}
                  step={25}
                  hint="Use your own renewal quote, not a national average."
                />
                <NumberField
                  label="Servicing"
                  value={servicing}
                  onChange={setServicing}
                  prefix="£"
                  min={0}
                  step={25}
                  hint="Routine servicing and consumables over a year."
                />
                <NumberField
                  label="MOT"
                  value={mot}
                  onChange={setMot}
                  prefix="£"
                  min={0}
                  step={1}
                  hint={`DVSA maximum fee for a car is £${ukReference.motMaxFee.toFixed(2)}.`}
                />
                <NumberField
                  label="Tyres"
                  value={tyres}
                  onChange={setTyres}
                  prefix="£"
                  min={0}
                  step={25}
                  hint="Set aside an annual amount for wear and replacement."
                />
                <NumberField
                  label="Parking & permits"
                  value={parking}
                  onChange={setParking}
                  prefix="£"
                  min={0}
                  step={10}
                />
                <NumberField
                  label="Breakdown cover"
                  value={breakdown}
                  onChange={setBreakdown}
                  prefix="£"
                  min={0}
                  step={10}
                />
                <NumberField
                  label="Repairs contingency"
                  value={repairs}
                  onChange={setRepairs}
                  prefix="£"
                  min={0}
                  step={25}
                  hint="A buffer for unexpected faults is cheaper than a surprise bill."
                />
                <NumberField
                  label="Other costs"
                  value={other}
                  onChange={setOther}
                  prefix="£"
                  min={0}
                  step={10}
                  hint="Cleaning, accessories or any other regular expense."
                />
              </div>
            </section>

            <section
              aria-labelledby="running-finance"
              className="border-t border-line pt-6"
            >
              <h2
                id="running-finance"
                className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.14em] text-graphite"
              >
                Finance (optional)
              </h2>
              <NumberField
                label="Monthly finance payment"
                value={financeMonthly}
                onChange={setFinanceMonthly}
                prefix="£"
                min={0}
                step={10}
                hint="Leave at £0 to exclude borrowing from the total. Included in every result when entered."
              />
            </section>
          </div>

          <p className="mt-6 border-t border-line pt-3 text-[0.625rem] leading-relaxed text-graphite">
            Reference values last checked {ukReference.lastChecked}. Fuel defaults are UK
            forecourt averages; electricity is the Ofgem price-cap rate for October to December
            2026. Every figure is editable and none is a forecast.
          </p>
        </div>

        <div className="space-y-5">
          <ResultPanel>
            <ResultHero
              label="Estimated annual running cost"
              value={
                result.driven > 0 ? formatCurrency(result.annualTotal) : "—"
              }
              suffix={result.driven > 0 ? "per year" : undefined}
              note={
                result.driven > 0
                  ? `${energyLabel}, tax, insurance, servicing, MOT and other costs combined. ${
                      result.hasFinance
                        ? "Includes the finance payment you entered."
                        : "Excludes finance and depreciation."
                    }`
                  : "Add an annual mileage above to build an estimate."
              }
            />
            <ResultRows
              className="mt-6"
              rows={[
                {
                  label: "Monthly equivalent",
                  value:
                    result.driven > 0
                      ? `${formatCurrency(result.monthlyTotal)}/mo`
                      : "—",
                  emphasis: true,
                },
                {
                  label: "Cost per mile",
                  value:
                    result.driven > 0
                      ? `${formatNumber(result.costPerMile * 100, 1)}p`
                      : "—",
                },
                {
                  label: `${energyLabel} share of total`,
                  value:
                    result.annualTotal > 0
                      ? `${formatNumber(result.energyShare, 0)}%`
                      : "—",
                },
                {
                  label: `${energyLabel} per year`,
                  value: formatCurrency(result.energyCost),
                },
              ]}
            />
            <ToolNote tone="dark">
              Depreciation is excluded because it is not a cash bill during the year, but it is
              usually the largest cost of new-car ownership. Finance is included only when you
              enter it above.
            </ToolNote>
          </ResultPanel>

          <div className="border border-line bg-white">
            <div className="flex items-baseline justify-between gap-4 border-b border-line p-5">
              <div>
                <p className="eyebrow">Where it goes</p>
                <h2 className="mt-1 text-lg font-semibold">Annual breakdown</h2>
              </div>
              <p className="font-mono text-sm tabular-nums text-ink">
                {formatCurrency(result.annualTotal)}
              </p>
            </div>
            <div className="p-5">
              {result.categories.length ? (
                <>
                  <BreakdownBar
                    items={result.categories.map((category) => ({
                      label: category.label,
                      value: category.value,
                      color: category.color,
                    }))}
                    total={result.annualTotal}
                  />
                  <dl className="mt-5 divide-y divide-line">
                    {result.categories.map((category) => (
                      <div
                        key={category.label}
                        className="flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <dt className="text-sm text-graphite">
                          {category.label}
                        </dt>
                        <dd className="text-sm tabular-nums text-ink">
                          {formatCurrency(category.value)}
                          <span className="ml-3 inline-block w-9 text-right text-[0.6875rem] text-graphite">
                            {result.annualTotal > 0
                              ? `${formatNumber(
                                  (category.value / result.annualTotal) * 100,
                                  0,
                                )}%`
                              : "0%"}
                          </span>
                        </dd>
                      </div>
                    ))}
                    <div className="flex items-baseline justify-between gap-4 py-3">
                      <dt className="text-sm font-semibold text-ink">
                        Total annual cost
                      </dt>
                      <dd className="text-sm font-semibold tabular-nums text-ink">
                        {formatCurrency(result.annualTotal)}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <p className="text-sm text-graphite">
                  Enter some costs to see how the annual total is made up.
                </p>
              )}
            </div>
          </div>

          <div className="border border-line bg-paper-deep/50 p-5">
            <p className="text-[0.6875rem] leading-relaxed text-graphite">
              A useful check: divide the annual total by 12 and set that amount aside each month
              in a separate account. Insurance, MOT and tyres rarely arrive in the same month,
              which is why an annual view is more honest than a monthly one.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
