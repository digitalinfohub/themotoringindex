import Link from "next/link";
import { footerColumns, site } from "@/lib/site";
import { Logo } from "@/components/site/logo";
import { ArrowUpRight } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="shell pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_2.85fr]">
          <div className="max-w-sm">
            <Logo inverted />
            <p className="mt-6 max-w-xs font-serif text-[1.0625rem] leading-relaxed text-paper/70">
              Cars. Reviews. Knowledge. An independent UK publication for every stage of car
              ownership.
            </p>
            <p className="mt-5 text-xs leading-relaxed text-paper/45">
              Editorial content, research-based reviews and free tools. No account needed for
              any calculator. We do not sell cars and we are not a dealer, broker or lender.
            </p>
            <div className="mt-8 border-t border-paper/10 pt-5">
              <p className="font-mono text-[0.5625rem] uppercase tracking-[0.16em] text-paper/45">
                Built by
              </p>
              <a
                href={site.digitalInfohub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-paper transition-colors hover:text-accent-light"
              >
                Digital Infohub
                <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-2 text-xs leading-relaxed text-paper/40">
                Technology, AI and digital insight from an independent digital platform.
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3">
              {footerColumns.map((column) => (
                <div key={column.title}>
                  <h2 className="mb-4 font-mono text-[0.5625rem] font-normal uppercase tracking-[0.18em] text-paper/45">
                    {column.title}
                  </h2>
                  <ul className="space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-[0.8125rem] leading-snug text-paper/75 transition-colors hover:text-paper"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-paper/40">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-xs text-paper/50">
            Website built by{" "}
            <a
              href={site.digitalInfohub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 underline decoration-paper/30 underline-offset-4 transition-colors hover:text-paper"
            >
              Digital Infohub
            </a>
          </p>
        </div>
        <p className="mt-4 max-w-3xl text-[0.6875rem] leading-relaxed text-paper/35">
          {site.disclaimer} Vehicle data is a reference catalogue of manufacturer-published
          figures, not live stock or a quotation. Fuel and tax figures are dated and editable in
          the relevant tools.
        </p>
      </div>
    </footer>
  );
}
