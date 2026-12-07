import Link from "next/link";
import { ArrowUpRight } from "@/components/ui/icons";
import { site } from "@/lib/site";

export function PartnerBox({ compact = false }: { compact?: boolean }) {
  return (
    <aside
      className={`relative border border-line bg-paper-deep/60 ${
        compact ? "p-5" : "p-6 sm:p-8"
      }`}
      aria-label="Sponsored partner information"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 border border-ink/15 bg-paper px-2 py-1 font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-graphite">
          Sponsored
        </span>
        <span className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-graphite/70">
          Partner
        </span>
      </div>
      <p className={`text-ink ${compact ? "text-sm" : "text-[0.95rem]"} leading-relaxed`}>
        <strong className="font-semibold">{site.name}</strong> was built by Digital Infohub.
        Discover Digital Infohub for technology insights, digital tools, AI developments and
        useful online resources.
      </p>
      <a
        href={site.digitalInfohub.url}
        target="_blank"
        rel="noopener noreferrer"
        className="link-arrow mt-4"
        aria-label="Explore Digital Infohub (opens in a new tab)"
      >
        Explore Digital Infohub <ArrowUpRight />
      </a>
      <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-relaxed text-graphite">
        This is a partner feature. It is not an independent editorial recommendation. Read our{" "}
        <Link
          href="/sponsored-content-policy"
          className="underline underline-offset-2 hover:text-accent"
        >
          sponsored content policy
        </Link>
        .
      </p>
    </aside>
  );
}
