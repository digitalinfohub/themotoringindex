"use client";

import { useId } from "react";

type CommonProps = {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
};

export function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
  placeholder,
  hint,
  error,
  id,
  inputMode = "decimal",
}: CommonProps & {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  inputMode?: "decimal" | "numeric";
}) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <div>
      <label htmlFor={fieldId} className="field-label">
        {label}
      </label>
      <div className="relative flex items-baseline gap-1.5 border-b border-ink/25 focus-within:border-accent">
        {prefix ? (
          <span className="pb-2.5 text-[1.0625rem] text-graphite" aria-hidden="true">
            {prefix}
          </span>
        ) : null}
        <input
          id={fieldId}
          type="number"
          inputMode={inputMode}
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          onChange={(event) => {
            const next = event.target.value === "" ? 0 : Number(event.target.value);
            onChange(Number.isFinite(next) ? next : 0);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ") || undefined}
          className="w-full bg-transparent px-0 py-2.5 text-[1.0625rem] tabular-nums text-ink placeholder:text-graphite/50 focus:outline-none"
        />
        {suffix ? (
          <span className="pb-2.5 text-sm text-graphite" aria-hidden="true">
            {suffix}
          </span>
        ) : null}
      </div>
      {hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function RangeField({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  format = (v: number) => String(v),
  hint,
  id,
}: CommonProps & {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  format?: (value: number) => string;
}) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = hint ? `${fieldId}-hint` : undefined;

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <label htmlFor={fieldId} className="text-[0.8125rem] font-semibold text-ink">
          {label}
        </label>
        <output
          htmlFor={fieldId}
          className="font-mono text-sm tabular-nums text-ink"
        >
          {format(value)}
        </output>
      </div>
      <input
        id={fieldId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-describedby={hintId}
        className="cursor-pointer"
      />
      <div className="mt-1 flex justify-between font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite/70">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
      {hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  hint,
  error,
  id,
}: CommonProps & {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  const generated = useId();
  const fieldId = id ?? generated;
  const hintId = hint ? `${fieldId}-hint` : undefined;

  return (
    <div>
      <label htmlFor={fieldId} className="field-label">
        {label}
      </label>
      <select
        id={fieldId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={hintId}
        aria-invalid={Boolean(error)}
        className="field-select"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      ) : null}
      {error ? <p className="field-error">{error}</p> : null}
    </div>
  );
}

export function CheckboxField({
  label,
  checked,
  onChange,
  description,
  id,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  description?: string;
  id?: string;
}) {
  const generated = useId();
  const fieldId = id ?? generated;
  return (
    <div className="flex items-start gap-3">
      <input
        id={fieldId}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#C2462B]"
      />
      <label htmlFor={fieldId} className="cursor-pointer text-sm leading-snug text-ink">
        {label}
        {description ? (
          <span className="mt-0.5 block text-xs text-graphite">{description}</span>
        ) : null}
      </label>
    </div>
  );
}

export function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 text-xs font-medium text-graphite underline decoration-graphite/30 underline-offset-4 transition-colors hover:text-accent"
    >
      Reset calculation
    </button>
  );
}
