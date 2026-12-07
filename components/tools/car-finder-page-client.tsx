"use client";

import { useSearchParams } from "next/navigation";
import { CarFinder } from "@/components/tools/car-finder";

export function CarFinderPageClient() {
  const params = useSearchParams();
  const query = (params.get("q") ?? "").slice(0, 100);

  return <CarFinder initialQuery={query} />;
}
