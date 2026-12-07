"use client";

import type {
  ButtonHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useEffect, useId, useRef } from "react";
import type { ArticleStatus } from "@/components/admin/types";
import { Check, Close, Info, Search } from "@/components/ui/icons";

export const inputClass =
  "w-full border border-ink/20 bg-white px-3 py-2 text-sm text-ink placeholder:text-graphite/45 transition-colors focus:border-accent focus:outline-none disabled:cursor-not-allowed disabled:bg-ink/[0.03] disabled:text-graphite";

export const textareaClass = `${inputClass} leading-relaxed`;

export const monoInputClass = `${inputClass} font-mono text-[0.8125rem]`;

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "accent";
  size?: "sm" | "md";
};

export function Button({
  variant = "secondary",
  size = "md",
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45";
  const sizes = {
    sm: "px-2.5 py-1.5 text-xs",
    md: "px-3.5 py-2 text-[0.8125rem]",
  };
  const variants = {
    primary: "bg-ink text-paper hover:bg-accent",
    accent: "bg-accent text-white hover:bg-accent-deep",
    secondary: "border border-ink/25 bg-white text-ink hover:border-ink hover:bg-paper",
    ghost: "text-graphite hover:bg-ink/5 hover:text-ink",
    danger: "border border-accent/40 bg-white text-accent-deep hover:border-accent hover:bg-accent hover:text-white",
  };
  return (
    <button
      type={type}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export function StatusBadge({ status }: { status: ArticleStatus }) {
  const styles: Record<ArticleStatus, string> = {
    Published: "border-[#1F4D3A]/25 bg-[#1F4D3A]/[0.07] text-[#1F4D3A]",
    Scheduled: "border-[#8A5A12]/25 bg-[#8A5A12]/[0.07] text-[#7A4D0A]",
    Draft: "border-ink/15 bg-ink/[0.04] text-graphite",
  };
  const dot: Record<ArticleStatus, string> = {
    Published: "bg-[#1F4D3A]",
    Scheduled: "bg-[#8A5A12]",
    Draft: "bg-graphite/60",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[0.5625rem] uppercase tracking-[0.1em] ${styles[status]}`}
    >
      <span className={`h-1 w-1 rounded-full ${dot[status]}`} aria-hidden />
      {status}
    </span>
  );
}

export function Panel({
  title,
  description,
  actions,
  children,
  bodyClassName = "p-4",
  className = "",
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
  className?: string;
}) {
  return (
    <section className={`border border-line bg-paper ${className}`}>
      {title ? (
        <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-4 py-3">
          <div>
            <h2 className="text-[0.8125rem] font-semibold text-ink">{title}</h2>
            {description ? (
              <p className="mt-0.5 max-w-xl text-xs leading-relaxed text-graphite">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="shrink-0">{actions}</div> : null}
        </header>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function FormSection({
  title,
  description,
  children,
  className = "",
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <fieldset className={`border-t border-line pt-4 first:border-t-0 first:pt-0 ${className}`}>
      <legend className="sr-only">{title}</legend>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-graphite">
          {title}
        </h3>
      </div>
      {description ? (
        <p className="-mt-2 mb-3 text-xs leading-relaxed text-graphite">{description}</p>
      ) : null}
      <div className="space-y-4">{children}</div>
    </fieldset>
  );
}

type FieldChrome = {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
};

function FieldLabel({
  id,
  label,
  hint,
  error,
  required,
}: Omit<FieldChrome, "className">) {
  return (
    <div className="mb-1.5 flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="text-xs font-semibold text-ink">
        {label}
        {required ? (
          <span className="ml-1 text-accent" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      {hint ? (
        <span className="text-right text-[0.625rem] leading-tight text-graphite">{hint}</span>
      ) : null}
    </div>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-accent-deep">
      {error}
    </p>
  );
}

export function TextField({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  required,
  className = "",
  placeholder,
  type = "text",
  mono = false,
  disabled,
  autoComplete,
}: FieldChrome & {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: "text" | "email" | "url" | "date" | "datetime-local" | "number";
  mono?: boolean;
  disabled?: boolean;
  autoComplete?: string;
}) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} hint={hint} error={error} required={required} />
      <input
        id={id}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        aria-required={required}
        className={mono ? monoInputClass : inputClass}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}

export function NumberField({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  required,
  className = "",
  min,
  max,
  step = 1,
  prefix,
  suffix,
}: FieldChrome & {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: string;
  suffix?: string;
}) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} hint={hint} error={error} required={required} />
      <div className="flex">
        {prefix ? (
          <span className="flex items-center border border-r-0 border-ink/20 bg-ink/[0.03] px-2.5 text-xs text-graphite">
            {prefix}
          </span>
        ) : null}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={Number.isFinite(value) ? value : ""}
          min={min}
          max={max}
          step={step}
          onChange={(event) => {
            const next = event.target.value === "" ? 0 : Number(event.target.value);
            onChange(Number.isFinite(next) ? next : 0);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass} tabular-nums`}
        />
        {suffix ? (
          <span className="flex items-center border border-l-0 border-ink/20 bg-ink/[0.03] px-2.5 text-xs text-graphite">
            {suffix}
          </span>
        ) : null}
      </div>
      <FieldError id={id} error={error} />
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  value,
  onChange,
  hint,
  error,
  required,
  className = "",
  rows = 8,
  placeholder,
  mono = false,
  ...rest
}: FieldChrome & {
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  placeholder?: string;
  mono?: boolean;
} & Pick<TextareaHTMLAttributes<HTMLTextAreaElement>, "autoCapitalize" | "spellCheck">) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} hint={hint} error={error} required={required} />
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        spellCheck={rest.spellCheck ?? true}
        className={mono ? `${textareaClass} font-mono text-[0.8125rem]` : textareaClass}
      />
      <FieldError id={id} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  hint,
  error,
  required,
  className = "",
  disabled,
  ...rest
}: FieldChrome & {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  disabled?: boolean;
} & Pick<SelectHTMLAttributes<HTMLSelectElement>, "name">) {
  return (
    <div className={className}>
      <FieldLabel id={id} label={label} hint={hint} error={error} required={required} />
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={inputClass}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <FieldError id={id} error={error} />
    </div>
  );
}

export function Toggle({
  label,
  description,
  checked,
  onChange,
  disabled,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const id = useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p id={id} className="text-sm font-medium text-ink">
          {label}
        </p>
        {description ? (
          <p className="mt-0.5 text-xs leading-relaxed text-graphite">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center border transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
          checked ? "border-accent bg-accent" : "border-ink/25 bg-ink/10"
        }`}
      >
        <span
          className={`block h-3.5 w-3.5 bg-white transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-[2px]"
          }`}
          aria-hidden
        />
      </button>
    </div>
  );
}

export function InlineNotice({
  tone = "info",
  title,
  children,
  action,
}: {
  tone?: "info" | "warning" | "success" | "error";
  title?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  const tones = {
    info: "border-line bg-white text-graphite",
    warning: "border-[#8A5A12]/25 bg-[#8A5A12]/[0.05] text-[#6B4A12]",
    success: "border-[#1F4D3A]/25 bg-[#1F4D3A]/[0.05] text-[#1F4D3A]",
    error: "border-accent/30 bg-accent/[0.04] text-accent-deep",
  };
  const icons = {
    info: <Info className="mt-0.5 h-4 w-4 shrink-0" />,
    warning: <Info className="mt-0.5 h-4 w-4 shrink-0" />,
    success: <Check className="mt-0.5 h-4 w-4 shrink-0" />,
    error: <Info className="mt-0.5 h-4 w-4 shrink-0" />,
  };
  return (
    <div className={`flex gap-2.5 border px-3.5 py-3 ${tones[tone]}`}>
      {icons[tone]}
      <div className="min-w-0 flex-1 text-xs leading-relaxed">
        {title ? <p className="mb-0.5 text-[0.8125rem] font-semibold text-ink">{title}</p> : null}
        <div>{children}</div>
      </div>
      {action ? <div className="shrink-0 self-center">{action}</div> : null}
    </div>
  );
}

export function CharCount({
  value,
  ideal,
  max,
}: {
  value: string;
  ideal: number;
  max: number;
}) {
  const length = value.trim().length;
  const over = length > ideal;
  return (
    <span
      className={`font-mono text-[0.5625rem] tabular-nums ${
        length > max ? "text-accent-deep" : over ? "text-[#7A4D0A]" : "text-graphite"
      }`}
    >
      {length}/{ideal}
    </span>
  );
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  width = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: "md" | "lg" | "xl";
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    if (!open) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const node = panelRef.current;
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const focusable = () =>
      Array.from(node?.querySelectorAll<HTMLElement>(selector) ?? []);

    const timer = window.setTimeout(() => {
      const items = focusable();
      (items[0] ?? node)?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = overflow;
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const widths = { md: "max-w-xl", lg: "max-w-3xl", xl: "max-w-5xl" };

  return (
    <div className="fixed inset-0 z-[95] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div
        className="absolute inset-0 bg-ink/55 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descriptionId : undefined}
        tabIndex={-1}
        className={`relative flex max-h-[92vh] w-full flex-col border border-line bg-paper shadow-2xl ${widths[width]}`}
      >
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <h2 id={titleId} className="text-base font-semibold text-ink">
              {title}
            </h2>
            {description ? (
              <p id={descriptionId} className="mt-1 text-xs leading-relaxed text-graphite">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center text-graphite transition-colors hover:bg-ink hover:text-paper"
            aria-label="Close dialog"
          >
            <Close />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{children}</div>
        {footer ? (
          <footer className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-line bg-white/60 px-5 py-3">
            {footer}
          </footer>
        ) : null}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="border border-dashed border-ink/20 bg-white/50 px-6 py-10 text-center">
      <p className="text-sm font-semibold text-ink">{title}</p>
      {description ? (
        <p className="mx-auto mt-1 max-w-md text-xs leading-relaxed text-graphite">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder,
  label,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-graphite" />
      <input
        type="search"
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={`${inputClass} pl-9`}
      />
    </div>
  );
}
