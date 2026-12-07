import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { PartnerBox } from "@/components/site/partner-box";
import { ArrowRight, Check, toolIcons } from "@/components/ui/icons";
import { buildMetadata, toolSchema } from "@/lib/seo";
import { tools } from "@/lib/site";
import { JsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = buildMetadata({
  title: "Free motoring tools and calculators",
  description:
    "Twelve free UK car calculators: affordability, savings, finance, running costs, fuel, EV charging, depreciation, rental, comparison, car finder and checklists.",
  path: "/tools",
});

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

const groups = [
  {
    name: "Plan the purchase",
    description: "Work out what you can afford, what to save and what borrowing really costs.",
    items: ["affordability-calculator", "savings-calculator", "finance-calculator", "depreciation-calculator"],
  },
  {
    name: "Run and own",
    description: "Understand the bills that arrive after the keys change hands.",
    items: ["running-cost-calculator", "fuel-cost-calculator", "ev-charging-calculator", "ownership-budget-planner"],
  },
  {
    name: "Choose and transact",
    description: "Compare vehicles, find a fit and check a car properly before you commit.",
    items: ["compare", "car-finder", "rental-cost-calculator", "inspection-checklist", "selling-checklist"],
  },
];

export default function ToolsPage() {
  return (
    <>
      <JsonLd
        data={tools.map((tool) =>
          toolSchema({ name: tool.name, description: tool.description, path: tool.href }),
        )}
      />
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }]} />
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3">Practical motoring tools</p>
              <h1 className="max-w-3xl text-[2.25rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3.25rem]">
                Numbers that make car ownership clearer.
              </h1>
              <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                Twelve free calculators and checklists for buying, financing, running and selling
                a car. No account, no personal details and no sales calls — just editable
                estimates with the working shown.
              </p>
            </div>
            <ul className="grid gap-3 border-t border-ink/15 pt-5 sm:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              {["Free, no sign-up", "Nothing stored", "Working shown", "Mobile friendly"].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-ink">
                  <Check className="text-accent" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="shell py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
          <div className="space-y-14">
            {groups.map((group) => (
              <section key={group.name} aria-labelledby={`group-${group.items[0]}`}>
                <div className="mb-6 flex items-end justify-between gap-6 border-t border-ink/20 pt-5">
                  <div>
                    <h2
                      id={`group-${group.items[0]}`}
                      className="text-[1.6rem] font-semibold leading-tight sm:text-[1.85rem]"
                    >
                      {group.name}
                    </h2>
                    <p className="mt-1.5 max-w-xl text-sm text-graphite">{group.description}</p>
                  </div>
                </div>
                <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
                  {group.items.map((slug) => {
                    const tool = tools.find((item) => item.slug === slug);
                    if (!tool) return null;
                    const Icon = toolIcons[iconBySlug[slug] ?? "affordability"];
                    return (
                      <Link
                        key={slug}
                        href={tool.href}
                        className="group flex flex-col bg-paper p-5 transition-colors hover:bg-white sm:p-6"
                      >
                        <div className="mb-5 flex items-start justify-between">
                          <span className="flex h-10 w-10 items-center justify-center border border-ink/12 text-ink transition-colors group-hover:border-accent group-hover:text-accent">
                            <Icon className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite/60">
                            {tool.group} · {tool.duration}
                          </span>
                        </div>
                        <h3 className="text-[1.0625rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                          {tool.name}
                        </h3>
                        <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-graphite">
                          {tool.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-ink">
                          Open tool
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <aside className="space-y-8">
            <div className="border border-line bg-white p-6">
              <p className="eyebrow mb-3">How our tools work</p>
              <div className="space-y-4 text-sm leading-relaxed text-graphite">
                <p>
                  Every calculator runs in your browser. The values you type are not sent to a
                  server, stored or shared.
                </p>
                <p>
                  Defaults use dated UK reference figures — pump prices, the Ofgem electricity
                  cap and GOV.UK vehicle tax rates — and every figure is editable.
                </p>
                <p>
                  Results are illustrative estimates. They are not quotations, valuations, credit
                  decisions or financial advice.
                </p>
              </div>
              <Link href="/about/editorial-standards" className="link-arrow mt-5">
                Our editorial standards <ArrowRight />
              </Link>
            </div>
            <PartnerBox compact />
          </aside>
        </div>
      </div>
    </>
  );
}
