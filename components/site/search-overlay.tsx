"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchEntry } from "@/lib/content/types";
import { searchEntries } from "@/lib/search-score";
import { withBasePath } from "@/lib/paths";
import { ArrowRight, Close, Search } from "@/components/ui/icons";

const quickLinks = [
  { label: "First car guide", href: "/buying-selling/first-car" },
  { label: "Car finance explained", href: "/guides/understanding-pcp-and-hp-car-finance" },
  { label: "Compare cars", href: "/tools/compare" },
  { label: "EV charging costs", href: "/tools/ev-charging-calculator" },
];

const typeStyles: Record<string, string> = {
  Guide: "text-graphite",
  News: "text-graphite",
  Review: "text-accent-deep",
  Vehicle: "text-graphite",
  Tool: "text-accent-deep",
  Page: "text-graphite",
  Article: "text-graphite",
};

export function SearchOverlay({
  entries,
  open,
  onClose,
}: {
  entries: SearchEntry[];
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", trapFocus);
      restoreFocusRef.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchEntries(entries, query, [], 8);
  }, [entries, query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90]">
      <button
        type="button"
        className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
        aria-label="Close search"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Search The Motoring Index"
        className="relative mx-auto mt-0 w-full max-w-3xl animate-slide-down bg-paper px-5 pb-7 pt-5 shadow-2xl sm:mt-24 sm:px-8 sm:pb-9"
      >
        <div className="mb-6 flex items-center justify-between">
          <span className="eyebrow">Search the index</span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            aria-label="Close search"
          >
            <Close />
          </button>
        </div>

        <form
          action={withBasePath("/search")}
          method="get"
          onSubmit={() => window.setTimeout(onClose, 120)}
        >
          <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
            <Search className="shrink-0 text-graphite" />
            <input
              ref={inputRef}
              type="search"
              name="q"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search cars, reviews, guides or tools…"
              className="w-full bg-transparent font-serif text-xl text-ink placeholder:text-graphite/70 focus:outline-none sm:text-2xl"
              autoComplete="off"
              aria-label="Search articles, reviews, vehicles and tools"
            />
            <button
              type="submit"
              className="hidden shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-ink hover:text-accent sm:inline-flex"
            >
              Search <ArrowRight />
            </button>
          </div>
        </form>

        {query.trim() ? (
          <div className="mt-5" aria-live="polite">
            {results.length ? (
              <>
                <p className="meta mb-2">{results.length} results</p>
                <ul className="-mx-2">
                  {results.map((entry) => (
                    <li key={entry.id}>
                      <Link
                        href={entry.href}
                        onClick={onClose}
                        className="group flex items-start gap-3 rounded-sm px-2 py-3 transition-colors hover:bg-paper-deep"
                      >
                        <span className="mt-0.5 w-16 shrink-0 font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-graphite">
                          {entry.type}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[0.95rem] font-medium leading-snug text-ink group-hover:text-accent">
                            {entry.title}
                          </span>
                          <span className="mt-0.5 line-clamp-1 block text-xs text-graphite">
                            {entry.description}
                          </span>
                        </span>
                        <span className={`mt-0.5 hidden text-[0.625rem] uppercase tracking-[0.1em] sm:block ${typeStyles[entry.type] ?? "text-graphite"}`}>
                          {entry.category}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/search?q=${encodeURIComponent(query)}`}
                  onClick={onClose}
                  className="link-arrow mt-4 pl-2"
                >
                  See all results <ArrowRight />
                </Link>
              </>
            ) : (
              <div className="py-4">
                <p className="text-sm text-ink">
                  No results for “{query}”. Try a manufacturer, model or topic.
                </p>
                <p className="mt-1 text-xs text-graphite">
                  For example: “hybrid”, “first car”, “PCP” or “MG4”.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6">
            <p className="eyebrow mb-3">Popular starting points</p>
            <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-center justify-between border-b border-line py-3 text-sm text-ink transition-colors hover:text-accent"
                  >
                    {link.label}
                    <ArrowRight className="text-graphite transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                  </Link>
                </li>
              ))}
            </ul>
              <p className="mt-4 text-xs text-graphite">
              Press <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.65rem]">Esc</kbd> to close.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
