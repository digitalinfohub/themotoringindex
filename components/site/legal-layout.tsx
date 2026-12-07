import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { PartnerBox } from "@/components/site/partner-box";
import { ArrowRight } from "@/components/ui/icons";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo";
import { site } from "@/lib/site";

export type LegalSection = { id: string; label: string };

export function LegalLayout({
  title,
  eyebrow,
  intro,
  updated,
  path,
  breadcrumbs,
  sections,
  children,
  showPartner = false,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  updated: string;
  path: string;
  breadcrumbs: { name: string; path: string }[];
  sections: LegalSection[];
  children: ReactNode;
  showPartner?: boolean;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([...breadcrumbs, { name: title, path }])}
      />
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs items={breadcrumbs} />
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="max-w-3xl text-[2.15rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-[2.9rem]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            {intro}
          </p>
          <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-graphite">
            Last updated {updated}
            <span className="mx-2 opacity-50">·</span>
            <Link
              href="/about/contact"
              className="underline decoration-line underline-offset-4 transition-colors hover:text-accent"
            >
              Ask a question
            </Link>
          </p>
        </div>
      </section>

      <div className="shell py-10 sm:py-14">
        <div className="mx-auto grid max-w-[1040px] gap-10 lg:grid-cols-[236px_minmax(0,720px)] lg:gap-16">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            {sections.length ? (
              <details className="mb-8 border border-line bg-white p-4 lg:hidden">
                <summary className="cursor-pointer text-sm font-semibold text-ink">
                  On this page
                </summary>
                <nav aria-label="On this page" className="mt-3">
                  <ol className="space-y-2">
                    {sections.map((section, index) => (
                      <li key={section.id} className="flex gap-2 text-sm">
                        <span className="font-mono text-[0.625rem] tabular-nums text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <a
                          href={`#${section.id}`}
                          className="text-graphite transition-colors hover:text-accent"
                        >
                          {section.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>
            ) : null}

            <div className="hidden lg:block">
              <div className="border-t border-ink/20 pt-4">
                <p className="eyebrow mb-3">On this page</p>
                <nav aria-label="On this page">
                  <ol className="space-y-2">
                    {sections.map((section, index) => (
                      <li key={section.id} className="flex gap-2 text-[0.8125rem]">
                        <span className="mt-0.5 font-mono text-[0.5625rem] tabular-nums text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <a
                          href={`#${section.id}`}
                          className="leading-snug text-graphite transition-colors hover:text-accent"
                        >
                          {section.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>

              <div className="mt-7 border-t border-line pt-4">
                <p className="eyebrow mb-2">Trust &amp; standards</p>
                <ul className="space-y-2 text-[0.8125rem]">
                  {[
                    { label: "Editorial standards", href: "/about/editorial-standards" },
                    { label: "Review methodology", href: "/about/review-methodology" },
                    { label: "Corrections policy", href: "/about/corrections-policy" },
                    { label: "Contact the desk", href: "/about/contact" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-graphite transition-colors hover:text-accent"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {showPartner ? (
                <div className="mt-7">
                  <PartnerBox compact />
                </div>
              ) : null}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="prose-editorial max-w-prose">{children}</div>

            <div className="mt-12 border-t border-line pt-5">
              <p className="text-[0.6875rem] leading-relaxed text-graphite">
                This page is part of The Motoring Index&apos;s public trust documentation. It
                describes how this publication operates and does not create rights beyond those
                provided by law. Questions or corrections are welcome via our{" "}
                <Link
                  href="/about/contact"
                  className="underline decoration-line underline-offset-4 hover:text-accent"
                >
                  contact page
                </Link>
                .
              </p>
              <p className="mt-3 text-[0.6875rem] text-graphite">
                Website built by{" "}
                <a
                  href={site.digitalInfohub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-ink underline decoration-line underline-offset-4 hover:text-accent"
                >
                  Digital Infohub
                </a>
                <span className="mx-2 opacity-40">·</span>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 hover:text-accent"
                >
                  About The Motoring Index <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
