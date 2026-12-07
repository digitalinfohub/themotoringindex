"use client";

import { useSearchParams } from "next/navigation";
import { SearchExplorer } from "@/components/site/search-explorer";
import type { SearchEntry } from "@/lib/content/types";

export function SearchPageClient({ entries }: { entries: SearchEntry[] }) {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").slice(0, 100);

  return <SearchExplorer entries={entries} initialQuery={query} />;
}
