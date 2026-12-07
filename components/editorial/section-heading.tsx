import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t pt-5 ${
        dark ? "border-paper/20" : "border-ink/20"
      } ${className}`}
    >
      <div>
        {eyebrow ? (
          <p className={`eyebrow mb-2 ${dark ? "text-paper/50" : ""}`}>{eyebrow}</p>
        ) : null}
        <h2
          className={`text-[1.65rem] font-semibold leading-[1.1] sm:text-[2rem] ${
            dark ? "text-paper" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {description ? (
          <p
            className={`mt-2 max-w-xl text-sm leading-relaxed ${
              dark ? "text-paper/55" : "text-graphite"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
      {href ? (
        <Link
          href={href}
          className={`link-arrow pb-1 ${dark ? "text-paper hover:text-accent-light" : ""}`}
        >
          {linkLabel} <ArrowRight />
        </Link>
      ) : null}
    </div>
  );
}
