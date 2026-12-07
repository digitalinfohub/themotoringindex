const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export const formatDate = (iso: string) => dateFormatter.format(new Date(iso));
export const formatShortDate = (iso: string) =>
  shortDateFormatter.format(new Date(iso));

export const formatCurrency = (
  value: number,
  options: { decimals?: number; compact?: boolean } = {},
) => {
  const { decimals = 0, compact = false } = options;
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    notation: compact ? "compact" : "standard",
  }).format(value);
};

export const formatNumber = (value: number, decimals = 0) =>
  new Intl.NumberFormat("en-GB", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);

export const formatMiles = (value: number) =>
  `${formatNumber(Math.round(value))} miles`;

/**
 * Avoid duplicated marques such as "MG MG4": when the model already starts
 * with the manufacturer, show the model on its own.
 */
export const vehicleName = (manufacturer: string, model: string) =>
  model.toLowerCase().startsWith(manufacturer.toLowerCase())
    ? model
    : `${manufacturer} ${model}`;

export const pluralise = (count: number, singular: string, plural?: string) =>
  `${formatNumber(count)} ${count === 1 ? singular : plural ?? `${singular}s`}`;

export const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

/** Round to the nearest pound, useful for calculator outputs. */
export const toPounds = (value: number) =>
  Number.isFinite(value) ? Math.round(value) : 0;

export const todayISO = () => new Date().toISOString().slice(0, 10);
