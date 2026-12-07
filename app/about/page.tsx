import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { PartnerBox } from "@/components/site/partner-box";
import { JsonLd } from "@/components/seo/json-ld";
import { ArrowRight, ArrowUpRight, Check, Info } from "@/components/ui/icons";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About The Motoring Index",
  description:
    "An independent UK motoring publication built around researched car reviews, practical ownership tools and clearly labelled commercial partnerships.",
  path: "/about",
});

const pillars = [
  {
    number: "01",
    title: "Automotive content",
    body: "Reviews, news, buying advice and ownership guides written for UK drivers. Every review states whether it is based on research or a physical road test, and every score uses the same ten categories.",
    links: [
      { label: "Car reviews", href: "/reviews" },
      { label: "Latest news", href: "/news" },
      { label: "Guides", href: "/guides" },
    ],
  },
  {
    number: "02",
    title: "Practical motoring tools",
    body: "Calculators and checklists for affordability, finance, savings, running costs, charging, comparison and inspection. They run in your browser, need no account and show the working behind every estimate.",
    links: [
      { label: "All tools", href: "/tools" },
      { label: "Car finder", href: "/tools/car-finder" },
      { label: "Compare cars", href: "/tools/compare" },
    ],
  },
  {
    number: "03",
    title: "Commercial partnerships",
    body: "Relevant partner features and, in future, clearly labelled affiliate links. Commercial relationships are disclosed at the point of use, and they never determine an editorial score or a verdict.",
    links: [
      { label: "Sponsored policy", href: "/sponsored-content-policy" },
      { label: "Affiliate disclosure", href: "/affiliate-disclosure" },
    ],
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-12">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
          <p className="eyebrow mb-3">About the publication</p>
          <h1 className="max-w-4xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3.2rem]">
            Cars, explained for the people who pay for them.
          </h1>
          <p className="mt-5 max-w-3xl font-serif text-[1.15rem] leading-relaxed text-graphite sm:text-[1.3rem]">
            The Motoring Index is an independent UK automotive publication and practical motoring
            platform. It exists to help people research, buy, finance, run, rent and sell a car
            without being sold to at every step.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink/15 pt-4 font-mono text-[0.625rem] uppercase tracking-[0.1em] text-graphite">
            <span>Independent UK publication</span>
            <span className="hidden opacity-30 sm:inline">/</span>
            <span>Established {site.founded}</span>
            <span className="hidden opacity-30 sm:inline">/</span>
            <span>Free tools, no account</span>
          </div>
        </div>
      </section>

      <div className="shell py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-3">Why we exist</p>
            <h2 className="max-w-2xl text-[1.8rem] font-semibold leading-[1.08] tracking-[-0.03em] sm:text-[2.3rem]">
              A car is a decision people live with. It deserves better than a listicle.
            </h2>
            <div className="mt-5 max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed text-graphite">
              <p>
                Most car content is built to generate a lead, a click or a finance enquiry. That
                is a poor match for a decision that affects a household budget for years. We take
                a different approach: explain the trade-offs, show the numbers and be explicit
                about what we know and what we do not.
              </p>
              <p>
                The publication is organised around the ownership journey rather than around
                manufacturers. A reader might arrive while choosing between petrol and electric,
                spend time with the running-cost calculator, then read a review of a used EV and
                end up on the selling checklist three years later. The navigation is designed to
                support that.
              </p>
              <p>
                We are not a dealership, broker, lender or price comparison marketplace. We do not
                sell cars, arrange finance or take a fee for a review score. Our useful output is
                information, and our reputation depends on it being trustworthy.
              </p>
            </div>
          </div>

          <aside className="border-t border-ink/20 pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="eyebrow mb-4">The short version</p>
            <dl className="space-y-4">
              {[
                { term: "What it is", detail: "An independent publication and tools platform" },
                { term: "Who it serves", detail: "UK drivers, buyers, sellers and owners" },
                { term: "How reviews work", detail: "Research-based assessments, labelled clearly" },
                { term: "What is free", detail: "Every article, calculator and checklist" },
                { term: "How it is funded", detail: "Labelled partner features and future affiliates" },
                { term: "Who built it", detail: "Digital Infohub" },
              ].map((item) => (
                <div key={item.term} className="border-b border-line pb-3">
                  <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                    {item.term}
                  </dt>
                  <dd className="mt-1 text-sm text-ink">{item.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>

      <section className="border-y border-line bg-white/60">
        <div className="shell py-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-t border-ink/20 pt-5">
            <div>
              <p className="eyebrow mb-2">Three pillars</p>
              <h2 className="text-[1.8rem] font-semibold sm:text-[2.1rem]">
                One publication, three useful jobs
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-graphite">
              Editorial builds the audience. Tools give people a reason to return. Commercial
              partnerships keep the publication independent.
            </p>
          </div>

          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="flex flex-col bg-paper p-6 sm:p-7">
                <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                  {pillar.number}
                </span>
                <h3 className="mt-4 text-xl font-semibold">{pillar.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite">{pillar.body}</p>
                <ul className="mt-5 space-y-1.5 border-t border-line pt-4">
                  {pillar.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-ink hover:text-accent"
                      >
                        {link.label}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="shell py-14">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <section aria-labelledby="what-we-are">
            <p className="eyebrow mb-3">Principles</p>
            <h2 id="what-we-are" className="text-2xl font-semibold">
              What we are — and what we are not
            </h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              <ul className="space-y-3">
                {[
                  "An independent publisher",
                  "A research-led review desk",
                  "A free tools provider",
                  "A clear commercial label",
                  "A corrections-first outlet",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-ink/85">
                    <Check className="mt-0.5 shrink-0 text-[#1F4D3A]" />
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {[
                  "Not a dealership or broker",
                  "Not a lender or credit broker",
                  "Not a vehicle marketplace",
                  "Not a paid-review service",
                  "Not a source of personal advice",
                ].map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-ink/70">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 bg-accent"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-graphite">
              If a future feature changes any of those statements — for example, adding a
              marketplace or a booking integration — we will say so plainly and explain how
              editorial independence is protected.
            </p>
          </section>

          <section aria-labelledby="how-we-make-money">
            <p className="eyebrow mb-3">Funding</p>
            <h2 id="how-we-make-money" className="text-2xl font-semibold">
              How the publication makes money
            </h2>
            <div className="mt-5 divide-y divide-line border-y border-line">
              {[
                {
                  title: "Partner features",
                  body: "A clearly labelled box, like the Digital Infohub partner feature on this page. Separated from editorial and never used to influence a verdict.",
                  href: "/sponsored-content-policy",
                  link: "Read the sponsored content policy",
                },
                {
                  title: "Affiliate links",
                  body: "If we recommend a product or service and earn a commission, the link will be labelled and disclosed in the article. No affiliate link is live in this build.",
                  href: "/affiliate-disclosure",
                  link: "Read the affiliate disclosure",
                },
                {
                  title: "Editorial independence",
                  body: "Commercial partners do not see reviews before publication, do not approve copy and cannot buy a score, a ranking or a place in a best-of list.",
                  href: "/about/editorial-standards",
                  link: "Read our editorial standards",
                },
              ].map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="text-[0.95rem] font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-graphite">{item.body}</p>
                  <Link href={item.href} className="mt-2 inline-flex text-xs font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent">
                    {item.link}
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="dark-section bg-ink py-14 text-paper">
        <div className="shell grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-accent-light">
              Our editorial position
            </p>
            <blockquote className="mt-4 max-w-3xl font-serif text-[1.6rem] leading-[1.35] text-paper sm:text-[2rem]">
              “A specification is not a verdict, and a discount is not advice. We tell readers what
              a car is like to live with, what it costs, and where the evidence is thin.”
            </blockquote>
          </div>
          <div className="flex flex-col gap-3 border-t border-paper/15 pt-6 sm:flex-row lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <Link href="/about/review-methodology" className="link-arrow text-paper hover:text-accent-light">
              Review methodology <ArrowRight />
            </Link>
            <Link href="/about/editorial-standards" className="link-arrow text-paper hover:text-accent-light">
              Editorial standards <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <div className="shell py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
          <div>
            <p className="eyebrow mb-3">How we review</p>
            <h2 className="max-w-xl text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-[2.3rem]">
              Research-led, clearly labelled, consistently scored.
            </h2>
            <div className="mt-4 max-w-2xl space-y-4 text-[0.9375rem] leading-relaxed text-graphite">
              <p>
                Every review uses the same ten categories and a 0–10 scale. A research-based review
                draws on manufacturer-published specifications, independent testing, safety data
                and owner evidence. It is not presented as a physical road test, and we do not
                imply that we have driven a car when we have not.
              </p>
              <p>
                Where a review is based on a road test, the page will say so explicitly and explain
                the conditions. Scores are our editorial judgement, not customer ratings or
                manufacturer claims. They are updated when new evidence changes the picture, with
                the revision noted.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
              <Link href="/about/review-methodology" className="link-arrow">
                Read the methodology <ArrowRight />
              </Link>
              <Link href="/reviews" className="link-arrow">
                Browse the reviews index <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            <PartnerBox />
            <div className="border border-line bg-white p-5">
              <p className="eyebrow mb-2">Builder credit</p>
              <p className="text-sm leading-relaxed text-ink/80">
                The Motoring Index was designed and built by{" "}
                <a
                  href={site.digitalInfohub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium underline decoration-line underline-offset-4 hover:text-accent"
                >
                  Digital Infohub
                </a>
                , an independent digital technology and information platform. The partnership does
                not give Digital Infohub any influence over editorial verdicts.
              </p>
              <a
                href={site.digitalInfohub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-arrow mt-4"
              >
                digitalinfohub.net <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="border-t border-line bg-paper-deep/50">
        <div className="shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <p className="max-w-xl text-sm leading-relaxed text-graphite">
              Spot something wrong, unclear or out of date? Corrections are welcome and handled
              under a published policy.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/about/corrections-policy" className="btn-outline">
              Corrections policy
            </Link>
            <Link href="/about/contact" className="btn-primary">
              Contact the desk <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
