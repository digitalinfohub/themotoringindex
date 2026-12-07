/** Shared, pure calculation helpers used by the interactive tools. */

export function monthlyPayment(
  principal: number,
  annualRatePercent: number,
  months: number,
): number {
  if (principal <= 0 || months <= 0) return 0;
  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  return (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

export function totalRepayable(
  principal: number,
  annualRatePercent: number,
  months: number,
): number {
  return monthlyPayment(principal, annualRatePercent, months) * months;
}

export function monthsToSave(
  target: number,
  current: number,
  monthlyContribution: number,
  annualRatePercent = 0,
): number | null {
  const remaining = Math.max(0, target - current);
  if (remaining === 0) return 0;
  if (monthlyContribution <= 0) return null;

  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) return Math.ceil(remaining / monthlyContribution);

  // Solve n for FV of an annuity plus current savings.
  const numerator = remaining * monthlyRate + monthlyContribution;
  const denominator = current * monthlyRate + monthlyContribution;
  if (denominator <= 0) return null;
  const months = Math.log(numerator / denominator) / Math.log(1 + monthlyRate);
  return Number.isFinite(months) ? Math.max(1, Math.ceil(months)) : null;
}

export function savingsBalance(
  current: number,
  monthlyContribution: number,
  months: number,
  annualRatePercent = 0,
): number {
  const monthlyRate = annualRatePercent / 100 / 12;
  if (monthlyRate === 0) return current + monthlyContribution * months;
  let balance = current;
  for (let month = 0; month < months; month += 1) {
    balance = balance * (1 + monthlyRate) + monthlyContribution;
  }
  return balance;
}

export function monthsLabel(months: number | null): string {
  if (months === null) return "—";
  if (months === 0) return "Already there";
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  if (years === 0) return `${remainder} month${remainder === 1 ? "" : "s"}`;
  if (remainder === 0) return `${years} year${years === 1 ? "" : "s"}`;
  return `${years} yr ${remainder} mo`;
}

/** Simple straight-line-plus-curve depreciation used for illustrative estimates. */
export function estimateResidualValue(
  price: number,
  ageYears: number,
  annualMileage: number,
  retention: number,
): number {
  const ageFactor = Math.pow(retention, Math.max(0, ageYears));
  const mileagePenalty = Math.min(0.22, Math.max(0, (annualMileage - 8000) / 120000));
  return Math.max(price * 0.08, price * ageFactor * (1 - mileagePenalty));
}

export function milesToCost(
  miles: number,
  pencePerLitre: number,
  mpg: number,
): number {
  if (miles <= 0 || mpg <= 0 || pencePerLitre <= 0) return 0;
  const litres = miles / (mpg * 4.54609);
  return litres * (pencePerLitre / 100);
}

export function evEnergyCost(
  kwh: number,
  pencePerKwh: number,
  chargingLossPercent = 10,
): number {
  if (kwh <= 0 || pencePerKwh <= 0) return 0;
  const lossMultiplier = 1 + Math.max(0, chargingLossPercent) / 100;
  return kwh * lossMultiplier * (pencePerKwh / 100);
}

export function safeNumber(value: number, fallback = 0): number {
  return Number.isFinite(value) ? value : fallback;
}

export function roundPounds(value: number): number {
  return Math.round(safeNumber(value));
}
