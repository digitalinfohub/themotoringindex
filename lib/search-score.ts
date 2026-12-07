import type { SearchEntry } from "@/lib/content/types";

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9£. ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function scoreEntry(entry: SearchEntry, query: string): number {
  const q = normalise(query);
  if (!q) return 0;
  const tokens = q.split(" ").filter((token) => token.length > 1);
  if (!tokens.length) return 0;

  const title = normalise(entry.title);
  const category = normalise(entry.category);
  const description = normalise(entry.description);
  const keywords = normalise(entry.keywords);
  let score = 0;

  for (const token of tokens) {
    let tokenScore = 0;
    if (title === token) tokenScore += 18;
    if (title.startsWith(token)) tokenScore += 10;
    if (title.includes(token)) tokenScore += 7;
    if (category.includes(token)) tokenScore += 3;
    if (keywords.includes(token)) tokenScore += 4;
    if (description.includes(token)) tokenScore += 2;
    if (!tokenScore) return 0;
    score += tokenScore;
  }

  if (title.includes(q)) score += 8;
  if (entry.type === "Tool") score += 1;
  return score;
}

export function searchEntries(
  entries: SearchEntry[],
  query: string,
  types: SearchEntry["type"][] = [],
  limit = 30,
): SearchEntry[] {
  const pool = types.length
    ? entries.filter((entry) => types.includes(entry.type))
    : entries;

  if (!query.trim()) {
    return pool.slice(0, 12);
  }

  return pool
    .map((entry) => ({ entry, score: scoreEntry(entry, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ entry }) => entry);
}
