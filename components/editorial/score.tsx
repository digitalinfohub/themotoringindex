export function ScoreDial({
  score,
  size = "md",
  tone = "light",
  label,
}: {
  score: number;
  size?: "sm" | "md" | "lg";
  tone?: "light" | "dark";
  label?: string;
}) {
  const dimensions = {
    sm: { box: 44, radius: 19, stroke: 2.5, text: "text-[0.7rem]" },
    md: { box: 56, radius: 24, stroke: 2.5, text: "text-sm" },
    lg: { box: 88, radius: 38, stroke: 3, text: "text-2xl" },
  }[size];

  const circumference = 2 * Math.PI * dimensions.radius;
  const progress = Math.max(0, Math.min(score / 10, 1));
  const dark = tone === "dark";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center ${
        dark ? "text-paper" : "text-ink"
      }`}
      style={{ width: dimensions.box, height: dimensions.box }}
      role="img"
      aria-label={label ?? `Score ${score.toFixed(1)} out of 10`}
    >
      <svg
        viewBox={`0 0 ${dimensions.box} ${dimensions.box}`}
        className="absolute inset-0 -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={dimensions.box / 2}
          cy={dimensions.box / 2}
          r={dimensions.radius}
          fill={dark ? "rgba(247,245,240,0.06)" : "rgba(18,19,22,0.04)"}
          stroke={dark ? "rgba(247,245,240,0.2)" : "rgba(18,19,22,0.14)"}
          strokeWidth={1}
        />
        <circle
          cx={dimensions.box / 2}
          cy={dimensions.box / 2}
          r={dimensions.radius}
          fill="none"
          stroke="#C2462B"
          strokeWidth={dimensions.stroke}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`relative font-sans font-semibold tabular-nums ${dimensions.text}`}
      >
        {score.toFixed(1)}
      </span>
    </span>
  );
}

export function ScoreBar({
  label,
  score,
  tone = "light",
}: {
  label: string;
  score: number;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <span
          className={`text-[0.8125rem] ${dark ? "text-paper/75" : "text-ink/80"}`}
        >
          {label}
        </span>
        <span
          className={`font-mono text-xs tabular-nums ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {score.toFixed(1)}
        </span>
      </div>
      <div
        className={`h-[3px] w-full ${dark ? "bg-paper/15" : "bg-ink/10"}`}
        role="img"
        aria-label={`${label}: ${score.toFixed(1)} out of 10`}
      >
        <div
          className="h-full bg-accent"
          style={{ width: `${Math.max(0, Math.min(score, 10)) * 10}%` }}
        />
      </div>
    </div>
  );
}

export function VerdictBadge({
  label,
  tone = "light",
}: {
  label: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <span
      className={`inline-flex items-center border px-2.5 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.14em] ${
        dark
          ? "border-accent-light/40 bg-accent/15 text-accent-light"
          : "border-accent/25 bg-accent/[0.06] text-accent-deep"
      }`}
    >
      {label}
    </span>
  );
}
