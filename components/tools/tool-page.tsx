import Link from "next/link";
import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { tools, toolBySlug } from "@/lib/site";
import { toolIcons, ArrowRight, Info } from "@/components/ui/icons";
import { PartnerBox } from "@/components/site/partner-box";

const iconBySlug: Record<string, keyof typeof toolIcons> = {
  "affordability-calculator": "affordability",
  "savings-calculator": "savings",
  "finance-calculator": "finance",
  "running-cost-calculator": "running",
  "fuel-cost-calculator": "fuel",
  "ev-charging-calculator": "ev",
  compare: "compare",
  "depreciation-calculator": "depreciation",
  "rental-cost-calculator": "rental",
  "inspection-checklist": "inspection",
  "selling-checklist": "selling",
  "ownership-budget-planner": "ownership",
};

export function ToolPage({
  slug,
  title,
  description,
  children,
  howItWorks,
  assumptions,
  related = [],
  showPartner = false,
  dataNote = "Nothing stored",
}: {
  slug: string;
  title: string;
  description: string;
  children: ReactNode;
  howItWorks: ReactNode;
  assumptions: string[];
  related?: string[];
  showPartner?: boolean;
  dataNote?: string;
}) {
  const tool = toolBySlug(slug);
  const index = tools.findIndex((item) => item.slug === slug);
  const Icon = toolIcons[iconBySlug[slug] ?? "affordability"];
  const relatedTools = related
    .map((relatedSlug) => toolBySlug(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <section className="border-b border-line bg-paper-deep/50">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Tools", path: "/tools" },
              { name: title, path: tool?.href ?? "/tools" },
            ]}
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-ink/15 bg-paper text-ink">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="eyebrow">
                  {tool?.group ?? "Tool"} · {String(index + 1).padStart(2, "0")} /{" "}
                  {String(tools.length).padStart(2, "0")}
                </p>
              </div>
              <h1 className="max-w-3xl text-[2rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[2.75rem]">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                {description}
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-8 gap-y-2 border-t border-ink/15 pt-4 text-[0.6875rem] text-graphite lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">
                  Cost
                </dt>
                <dd className="mt-1 text-ink">Free, no account</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">
                  Time
                </dt>
                <dd className="mt-1 text-ink">{tool?.duration ?? "2 min"}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">
                  Data
                </dt>
                <dd className="mt-1 text-ink">{dataNote}</dd>
              </div>
              <div>
                <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em]">
                  Updated
                </dt>
                <dd className="mt-1 text-ink">7 Dec 2026</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="shell py-9 sm:py-12">
        <div className="mx-auto max-w-5xl">{children}</div>
      </div>

      <section className="border-t border-line bg-white/60">
        <div className="shell py-12">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">How this is calculated</p>
              <div className="prose-editorial text-[0.9375rem]">{howItWorks}</div>
            </div>
            <div>
              <p className="eyebrow mb-3">Assumptions and limits</p>
              <ul className="space-y-3">
                {assumptions.map((assumption) => (
                  <li key={assumption} className="flex gap-2.5 text-sm leading-relaxed text-graphite">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{assumption}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-l-2 border-ink/20 pl-4 text-xs leading-relaxed text-graphite">
                This tool is general guidance. It is not financial advice, a lending decision, a
                quotation, a valuation or a professional inspection report. Your own
                circumstances may produce a different result.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell py-12">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-2">Keep going</p>
              <h2 className="text-2xl font-semibold">Related tools</h2>
            </div>
            <Link href="/tools" className="link-arrow hidden sm:inline-flex">
              All tools <ArrowRight />
            </Link>
          </div>
          <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((relatedTool) => (
              <Link
                key={relatedTool.slug}
                href={relatedTool.href}
                className="group flex items-start justify-between gap-4 bg-paper p-5 transition-colors hover:bg-paper-deep"
              >
                <div>
                  <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                    {relatedTool.group}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold leading-snug text-ink">
                    {relatedTool.shortName}
                  </p>
                </div>
                <ArrowRight className="mt-1 shrink-0 text-graphite transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
          {showPartner ? (
            <div className="mt-10 max-w-xl">
              <PartnerBox compact />
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
