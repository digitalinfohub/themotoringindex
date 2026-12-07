"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { SearchEntry } from "@/lib/content/types";
import { searchEntries } from "@/lib/search-score";
import { ArrowRight, Close, Search } from "@/components/ui/icons";
import { formatDate } from "@/lib/format";

const filters: { label: string; types: SearchEntry["type"][] }[] = [
  { label: "Everything", types: [] },
  { label: "Guides", types: ["Guide"] },
  { label: "News", types: ["News"] },
  { label: "Reviews", types: ["Review"] },
  { label: "Vehicles", types: ["Vehicle"] },
  { label: "Tools", types: ["Tool"] },
  { label: "Pages", types: ["Page"] },
];

const quickLinks = [
  "first car",
  "car finance",
  "electric",
  "used car",
  "running costs",
  "compare",
];

export function SearchExplorer({
  entries,
  initialQuery = "",
}: {
  entries: SearchEntry[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState(0);
  const active = filters[filter];
  const results = useMemo(
    () => searchEntries(entries, query, active.types, 40),
    [entries, query, active.types],
  );

  const hasQuery = query.trim().length > 0;

  return (
    <div>
      <div className="border-y border-ink/20 py-5">
        <label htmlFor="search-input" className="sr-only">
          Search articles, reviews, vehicles, guides and tools
        </label>
        <div className="flex items-center gap-3 border-b-2 border-ink pb-3">
          <Search className="shrink-0 text-graphite" />
          <input
            id="search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search “first car”, “PCP”, “MG4”, “charging”…"
            autoComplete="off"
            className="w-full bg-transparent font-serif text-xl text-ink placeholder:text-graphite/60 focus:outline-none sm:text-2xl"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="flex h-8 w-8 shrink-0 items-center justify-center text-graphite hover:text-ink"
            >
              <Close className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter results by type">
          {filters.map((item, index) => (
            <button
              key={item.label}
              type="button"
              aria-pressed={filter === index}
              onClick={() => setFilter(index)}
              className={`border px-3 py-1.5 text-[0.6875rem] font-medium transition-colors ${
                filter === index
                  ? "border-ink bg-ink text-paper"
                  : "border-ink/15 text-ink hover:border-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-graphite" aria-live="polite">
          {hasQuery ? (
            <>
              <strong className="text-ink">{results.length}</strong>{" "}
              {results.length === 1 ? "result" : "results"}
            </>
          ) : (
            "Search across the publication"
          )}
        </p>
      </div>

      {!hasQuery ? (
        <div className="mt-10 border border-line bg-white p-6 sm:p-8">
          <p className="eyebrow mb-3">Start with a topic</p>
          <p className="max-w-2xl text-sm leading-relaxed text-graphite">
            Search the full index: 54 editorial guides and news articles, 10 research-based car
            reviews, 28 reference vehicles and all 12 tools. Try one of these.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {quickLinks.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="border border-ink/15 px-3 py-1.5 text-xs text-ink transition-colors hover:border-ink hover:bg-paper-deep"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      ) : results.length ? (
        <ol className="mt-6 divide-y divide-line border-y border-line">
          {results.map((entry) => (
            <li key={entry.id}>
              <Link href={entry.href} className="group flex gap-4 py-5 sm:gap-6">
                <span className="mt-1 w-14 shrink-0 font-mono text-[0.5625rem] uppercase tracking-[0.1em] text-graphite sm:w-20">
                  {entry.type}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[1.05rem] font-semibold leading-snug text-ink transition-colors group-hover:text-accent">
                    {entry.title}
                  </span>
                  <span className="mt-1 block text-[0.8125rem] leading-relaxed text-graphite">
                    {entry.description}
                  </span>
                  <span className="mt-2 block font-mono text-[0.5625rem] uppercase tracking-[0.08em] text-graphite/70">
                    {entry.category}
                    {entry.date ? ` · ${formatDate(entry.date)}` : ""}
                  </span>
                </span>
                <ArrowRight className="mt-1 shrink-0 text-graphite transition-transform group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="mt-10 border border-line bg-white p-8 text-center">
          <p className="text-base font-medium text-ink">No results for “{query}”.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-graphite">
            Try a broader term, check the spelling, or browse the sections directly.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4 text-xs">
            <Link href="/reviews" className="underline underline-offset-4 hover:text-accent">
              Reviews
            </Link>
            <Link href="/guides" className="underline underline-offset-4 hover:text-accent">
              Guides
            </Link>
            <Link href="/tools" className="underline underline-offset-4 hover:text-accent">
              Tools
            </Link>
            <Link href="/news" className="underline underline-offset-4 hover:text-accent">
              News
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
