import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...props}>
      <path d="M3.5 10h13M11.5 5l5 5-5 5" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...props}>
      <path d="M6 14 14 6M7 6h7v7" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" {...base} {...props}>
      <path d="m3.5 6 4.5 4.5L12.5 6" />
    </svg>
  );
}

export function Search(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="19" height="19" {...base} {...props}>
      <circle cx="8.75" cy="8.75" r="5.25" />
      <path d="m12.75 12.75 3.5 3.5" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" {...base} {...props}>
      <path d="m5 5 10 10M15 5 5 15" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg viewBox="0 0 22 22" width="22" height="22" {...base} {...props}>
      <path d="M3 7h16M3 12h16M3 17h11" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
      <path d="m3 8.5 3.2 3L13 4.5" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  );
}

export function Minus(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" {...base} {...props}>
      <path d="M3 8h10" />
    </svg>
  );
}

export function Gauge(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M4 17a9 9 0 1 1 16 0" />
      <path d="M8.5 12.5 12 9l4 5.5" />
      <circle cx="12" cy="17" r="1.4" />
    </svg>
  );
}

export function Fuel(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6A1.5 1.5 0 0 1 14 5.5V20M4 20h11" />
      <path d="M5 10h9M14 7h2.5L19 9.5V16a1.8 1.8 0 0 0 3.6 0v-5" />
      <path d="M7.5 13.5h4" />
    </svg>
  );
}

export function Wallet(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 9h18M16 13.5h2" />
    </svg>
  );
}

export function Calculator(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" />
    </svg>
  );
}

export function Car(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M4 16v-3.2L6 7h12l2 5.8V16" />
      <path d="M3 16h18M4 16v2.5M20 16v2.5M6.5 12h11" />
      <circle cx="7.5" cy="16" r="1.4" />
      <circle cx="16.5" cy="16" r="1.4" />
    </svg>
  );
}

export function Bolt(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M13 3 5.5 13.5H11L10 21l7.5-10.5H12L13 3Z" />
    </svg>
  );
}

export function Clipboard(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M9 4.5H7.5A1.5 1.5 0 0 0 6 6v14a1.5 1.5 0 0 0 1.5 1.5h9A1.5 1.5 0 0 0 18 20V6a1.5 1.5 0 0 0-1.5-1.5H15" />
      <rect x="9" y="3" width="6" height="3.5" rx="1" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function TrendDown(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M3 7l6.5 6.5 4-4L21 17" />
      <path d="M15 17h6v-6" />
    </svg>
  );
}

export function Key(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <circle cx="8" cy="8" r="4" />
      <path d="m11 11 8 8M16 16l2-2M18.5 18.5l2-2" />
    </svg>
  );
}

export function Chart(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <path d="M4 20V4M4 20h16" />
      <path d="M8 16v-4M12 16V7M16 16v-6M20 16v-3" />
    </svg>
  );
}

export function Info(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" {...base} {...props}>
      <circle cx="10" cy="10" r="7.25" />
      <path d="M10 9v4.5M10 6.6v.01" />
    </svg>
  );
}

export function Reset(props: IconProps) {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" {...base} {...props}>
      <path d="M4.25 8.5A6 6 0 1 1 5 13.5" />
      <path d="M4 4v4.75h4.75" />
    </svg>
  );
}

export function Monitor(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" {...base} {...props}>
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path d="M8 20h8M12 16v4" />
    </svg>
  );
}

export const toolIcons = {
  affordability: Wallet,
  savings: Chart,
  finance: Calculator,
  running: Gauge,
  fuel: Fuel,
  ev: Bolt,
  compare: Car,
  depreciation: TrendDown,
  rental: Key,
  inspection: Clipboard,
  selling: Clipboard,
  ownership: Monitor,
} as const;
