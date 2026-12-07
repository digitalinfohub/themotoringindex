import Link from "next/link";
import { site } from "@/lib/site";

export function BrandMark({
  className = "",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  const stroke = inverted ? "#F7F5F0" : "#121316";
  const accent = inverted ? "#E87255" : "#C2462B";
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      role="img"
      aria-label="The Motoring Index mark"
    >
      <circle cx="22" cy="22" r="20.5" fill="none" stroke={stroke} strokeWidth="1.2" opacity="0.85" />
      <circle cx="22" cy="22" r="15.5" fill="none" stroke={stroke} strokeWidth="0.7" opacity="0.35" />
      {Array.from({ length: 15 }).map((_, i) => {
        const angle = (-210 + i * 24) * (Math.PI / 180);
        const inner = i % 3 === 0 ? 12.5 : 13.8;
        const outer = 16.5;
        return (
          <line
            key={i}
            x1={22 + Math.cos(angle) * inner}
            y1={22 + Math.sin(angle) * inner}
            x2={22 + Math.cos(angle) * outer}
            y2={22 + Math.sin(angle) * outer}
            stroke={stroke}
            strokeWidth={i % 3 === 0 ? 1.3 : 0.7}
            opacity={i % 3 === 0 ? 0.9 : 0.5}
          />
        );
      })}
      <path d="M22 22 30.4 13.6" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="22" cy="22" r="2.4" fill={accent} />
      <path d="M10 30.5h24" stroke={stroke} strokeWidth="0.7" opacity="0.3" />
    </svg>
  );
}

export function Wordmark({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-mono uppercase ${
          compact ? "text-[0.4375rem] tracking-[0.4em]" : "text-[0.5rem] tracking-[0.42em]"
        } ${inverted ? "text-paper/55" : "text-graphite"}`}
      >
        The
      </span>
      <span
        className={`mt-1 font-sans font-semibold uppercase ${
          compact ? "text-[0.875rem] tracking-[0.055em]" : "text-[1.0625rem] tracking-[0.045em]"
        } ${inverted ? "text-paper" : "text-ink"}`}
      >
        Motoring Index
      </span>
    </span>
  );
}

export function Logo({
  inverted = false,
  compact = false,
}: {
  inverted?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5"
      aria-label={`${site.name} — home`}
    >
      <BrandMark
        inverted={inverted}
        className={`${compact ? "h-8 w-8" : "h-9 w-9"} transition-transform duration-500 group-hover:rotate-[18deg]`}
      />
      <Wordmark inverted={inverted} compact={compact} />
    </Link>
  );
}
