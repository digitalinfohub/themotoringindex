import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/editorial/breadcrumbs";
import { SearchExplorer } from "@/components/site/search-explorer";
import { buildSearchIndex } from "@/lib/search";
import { buildMetadata } from "@/lib/seo";

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const query = raw?.trim();
  return buildMetadata({
    title: query ? `Search: ${query}` : "Search",
    description:
      "Search The Motoring Index across car reviews, automotive news, buying and selling guides, reference vehicles and free tools.",
    path: "/search",
    noindex: Boolean(query),
  });
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = Array.isArray(params.q) ? params.q[0] : params.q;
  const initialQuery = (raw ?? "").slice(0, 100);
  const entries = buildSearchIndex();

  return (
    <>
      <section className="border-b border-line bg-paper-deep/40">
        <div className="shell py-8 sm:py-11">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Search", path: "/search" }]} />
          <p className="eyebrow mb-3">Search</p>
          <h1 className="max-w-3xl text-[2.2rem] font-semibold leading-[1.02] tracking-[-0.035em] sm:text-[3rem]">
            Find the answer, not a list of links.
          </h1>
          <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-graphite">
            One index for reviews, reporting, practical guides, reference vehicles and every
            calculator. No account required.
          </p>
        </div>
      </section>
      <div className="shell py-8 sm:py-10">
        <div className="mx-auto max-w-4xl">
          <SearchExplorer entries={entries} initialQuery={initialQuery} />
        </div>
      </div>
    </>
  );
}
