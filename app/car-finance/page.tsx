import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { ArticleCard } from "@/components/editorial/article-card";
import { ArrowRight, Calculator, Chart, Info, Wallet } from "@/components/ui/icons";
import { articlesByCategory } from "@/lib/content/articles";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Car finance & savings",
  description:
    "Understand car finance and plan a purchase: affordability, savings timelines, HP, PCP, personal loans, APR and the total cost of borrowing. Free UK calculators.",
  path: "/car-finance",
});

const calculators = [
  {
    title: "Car affordability",
    copy: "Turn take-home pay and real outgoings into an indicative monthly motoring budget.",
    href: "/tools/affordability-calculator",
    icon: Wallet,
  },
  {
    title: "Car savings",
    copy: "See how long the deposit will take, what to save each month, and how the timeline changes.",
    href: "/tools/savings-calculator",
    icon: Chart,
  },
  {
    title: "Car finance",
    copy: "Estimate monthly repayments, total interest and the total cost across loan and PCP structures.",
    href: "/tools/finance-calculator",
    icon: Calculator,
  },
];

const products = [
  {
    name: "Cash",
    detail: "You own the car immediately and pay no interest.",
    caution: "Opportunity cost: savings may earn more elsewhere; keep an emergency reserve.",
  },
  {
    name: "Personal loan",
    detail: "Unsecured borrowing; the car is not security for the lender.",
    caution: "Rates depend on credit file; the loan can outlast the car.",
  },
  {
    name: "Hire purchase (HP)",
    detail: "Secured against the car; fixed monthly payments; own it at the end.",
    caution: "The car can be repossessed if you default; total cost exceeds cash price.",
  },
  {
    name: "Personal Contract Purchase (PCP)",
    detail: "Lower monthly payments with a balloon payment or return option at the end.",
    caution: "Mileage caps and condition charges; optional final payment is often large.",
  },
  {
    name: "Lease",
    detail: "Pay for use, not ownership; fixed term and mileage allowance.",
    caution: "No equity; excess mileage and damage charges; early exit can be expensive.",
  },
];

export default function CarFinancePage() {
  const guides = articlesByCategory("car-finance").slice(0, 6);

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs
            items={[{ name: "Home", path: "/" }, { name: "Car finance & savings", path: "/car-finance" }]}
          />
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow mb-3">Car finance & savings</p>
              <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
                The monthly payment is not the price.
              </h1>
              <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
                Understand what you are borrowing, what it costs over the term and what happens at
                the end. Plan the purchase before a dealer plans it for you.
              </p>
            </div>
            <p className="flex items-start gap-2 border-t border-ink/15 pt-4 text-xs leading-relaxed text-graphite lg:max-w-xs">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              Education, not advice. We are not a lender or broker, and no calculator result is a
              credit offer or quotation.
            </p>
          </div>
        </div>
      </section>

      <section className="shell py-10 sm:py-14">
        <div className="grid gap-px border border-line bg-line lg:grid-cols-3">
          {calculators.map((calc) => (
            <Link key={calc.href} href={calc.href} className="group flex flex-col bg-paper p-6 transition-colors hover:bg-white sm:p-8">
              <calc.icon className="h-6 w-6 text-ink transition-colors group-hover:text-accent" />
              <h2 className="mt-5 text-[1.15rem] font-semibold text-ink group-hover:text-accent">
                {calc.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite">{calc.copy}</p>
              <span className="link-arrow mt-5 text-[0.625rem]">
                Open calculator <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <div className="border-t border-ink/20 pt-5">
              <p className="eyebrow mb-2">The products</p>
              <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Five ways to pay for a car</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-graphite">
                Each has a different balance of ownership, risk and total cost. The cheapest monthly
                payment is rarely the cheapest outcome.
              </p>
            </div>
            <div className="mt-6 overflow-x-auto border border-line bg-white">
              <table className="table-spec min-w-[560px]">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>How it works</th>
                    <th>What to watch</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.name}>
                      <td className="whitespace-nowrap font-medium text-ink">{product.name}</td>
                      <td>{product.detail}</td>
                      <td className="text-graphite">{product.caution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-10 border-y border-line py-6">
              <p className="eyebrow mb-3">APR, in one paragraph</p>
              <p className="max-w-prose font-serif text-[1.05rem] leading-relaxed text-ink/85">
                APR combines the interest rate with most of the fees and assumes a particular
                repayment schedule. It is a useful way to compare offers, but it is not the total
                cost. A longer term can lower the monthly payment while increasing the interest you
                pay. The representative APR is the rate at least 51% of successful applicants get —
                your own offer can be higher. Always compare the total amount repayable.
              </p>
              <Link href="/guides/understanding-pcp-and-hp-car-finance" className="link-arrow mt-4">
                PCP and HP explained <ArrowRight />
              </Link>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="border border-line bg-ink p-6 text-paper">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/45">
                Before you sign
              </p>
              <ul className="mt-4 space-y-3">
                {[
                  "Ask for the total amount repayable, not just the monthly payment.",
                  "Check the mileage cap and the excess-mileage charge on a PCP.",
                  "Confirm what happens if you want to exit early.",
                  "Check whether the finance is secured against the car.",
                  "Budget for insurance, servicing and tyres separately.",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-xs leading-relaxed text-paper/70">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-light" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-line bg-white p-6">
              <p className="eyebrow mb-2">Ownership costs</p>
              <p className="text-sm leading-relaxed text-graphite">
                The payment is only one line. Add insurance, tax, servicing and energy to see the
                real monthly cost.
              </p>
              <Link href="/tools/running-cost-calculator" className="link-arrow mt-3">
                Running cost calculator <ArrowRight />
              </Link>
            </div>
            <div className="border border-line bg-paper-deep/60 p-6">
              <p className="eyebrow mb-2">Free of charge</p>
              <p className="text-xs leading-relaxed text-graphite">
                These tools are free and require no account. They do not collect your income,
                savings or any other personal information.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-14 border-t border-line bg-white/50 pt-10">
          <div className="mb-8">
            <p className="eyebrow mb-2">Finance guides</p>
            <h2 className="text-[1.65rem] font-semibold sm:text-[2rem]">Read the small print, first</h2>
          </div>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>

        <p className="mt-10 max-w-3xl border-l-2 border-ink/20 pl-4 text-xs leading-relaxed text-graphite">
          The Motoring Index is not authorised or regulated to provide financial advice. The
          calculators are illustrative models based on the inputs you choose. For advice on your
          circumstances, speak to a regulated adviser or contact the lender directly.
        </p>
      </section>
    </>
  );
}
