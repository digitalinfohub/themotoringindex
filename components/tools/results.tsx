import type { ReactNode } from "react";
import { Info } from "@/components/ui/icons";

export function ResultPanel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`border border-ink/12 bg-ink p-6 text-paper sm:p-8 ${className}`}>
      {children}
    </div>
  );
}

export function ResultHero({
  label,
  value,
  note,
  suffix,
}: {
  label: string;
  value: string;
  note?: string;
  suffix?: string;
}) {
  return (
    <div>
      <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-paper/50">
        {label}
      </p>
      <p className="mt-2 flex flex-wrap items-baseline gap-2">
        <span className="font-sans text-[2.5rem] font-semibold leading-none tabular-nums text-paper sm:text-[3.25rem]">
          {value}
        </span>
        {suffix ? (
          <span className="text-sm text-paper/50">{suffix}</span>
        ) : null}
      </p>
      {note ? <p className="mt-2 text-sm text-paper/55">{note}</p> : null}
    </div>
  );
}

export function ResultRows({
  rows,
  className = "",
}: {
  rows: { label: string; value: string; emphasis?: boolean; hint?: string }[];
  className?: string;
}) {
  return (
    <dl className={`divide-y divide-paper/10 ${className}`}>
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex items-baseline justify-between gap-4 py-2.5"
        >
          <dt
            className={`text-sm ${
              row.emphasis ? "font-medium text-paper" : "text-paper/60"
            }`}
          >
            {row.label}
            {row.hint ? (
              <span className="mt-0.5 block text-[0.6875rem] text-paper/35">
                {row.hint}
              </span>
            ) : null}
          </dt>
          <dd
            className={`shrink-0 text-right text-sm tabular-nums ${
              row.emphasis ? "font-semibold text-paper" : "text-paper/85"
            }`}
          >
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function StatGrid({
  items,
  tone = "light",
}: {
  items: { label: string; value: string; note?: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="bg-paper p-4 sm:p-5">
          <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
            {item.label}
          </dt>
          <dd
            className={`mt-1.5 text-lg font-semibold tabular-nums ${
              dark ? "text-ink" : "text-ink"
            }`}
          >
            {item.value}
          </dd>
          {item.note ? (
            <p className="mt-0.5 text-[0.6875rem] text-graphite">{item.note}</p>
          ) : null}
        </div>
      ))}
    </dl>
  );
}

export function ProgressIndicator({
  value,
  label,
  sublabel,
}: {
  value: number;
  label: string;
  sublabel?: string;
}) {
  const clamped = Math.max(0, Math.min(value, 100));
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <p className="text-sm font-medium text-ink">{label}</p>
        <p className="font-mono text-xs tabular-nums text-graphite">
          {Math.round(clamped)}%
        </p>
      </div>
      <div
        className="h-2 w-full bg-ink/10"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(clamped)}
        aria-label={label}
      >
        <div
          className="h-full bg-accent transition-[width] duration-500 ease-editorial"
          style={{ width: `${clamped}%` }}
        />
      </div>
      {sublabel ? <p className="mt-1.5 text-xs text-graphite">{sublabel}</p> : null}
    </div>
  );
}

export function ToolNote({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`mt-4 flex gap-2.5 border-t pt-3 text-[0.6875rem] leading-relaxed ${
        dark ? "border-paper/15 text-paper/45" : "border-line text-graphite"
      }`}
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <p>{children}</p>
    </div>
  );
}

export function BreakdownBar({
  items,
  total,
}: {
  items: { label: string; value: number; color: string }[];
  total: number;
}) {
  const safeTotal = total > 0 ? total : 1;
  return (
    <div>
      <div className="flex h-3 w-full overflow-hidden bg-ink/5" aria-hidden="true">
        {items.map((item) => (
          <div
            key={item.label}
            style={{
              width: `${Math.max(0, (item.value / safeTotal) * 100)}%`,
              backgroundColor: item.color,
            }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2 text-[0.6875rem] text-graphite">
            <span
              className="h-2 w-2 shrink-0"
              style={{ backgroundColor: item.color }}
              aria-hidden="true"
            />
            <span className="truncate">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
