import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you asked for has moved, been renamed or never existed.",
};

export default function NotFound() {
  return (
    <section className="shell py-20 sm:py-28">
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-[0.625rem] uppercase tracking-[0.16em] text-accent">404</p>
        <h1 className="mt-4 text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.04em] sm:text-[3.2rem]">
          That road does not go anywhere.
        </h1>
        <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-graphite">
          The page you asked for has moved, been renamed or never existed. Try the sections below,
          or search the index.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Return home <ArrowRight />
          </Link>
          <Link href="/search" className="btn-outline">
            Search the index
          </Link>
        </div>
        <nav aria-label="Helpful links" className="mt-12 border-t border-line pt-6">
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              { label: "Car reviews", href: "/reviews" },
              { label: "Buying & selling", href: "/buying-selling" },
              { label: "All tools", href: "/tools" },
              { label: "Guides", href: "/guides" },
              { label: "Electric vehicles", href: "/electric-vehicles" },
              { label: "Car rental", href: "/car-rental" },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group flex items-center justify-between border-b border-line py-3 text-sm text-ink"
                >
                  <span className="group-hover:text-accent">{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-graphite transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
