"use client";

import { useSearchParams } from "next/navigation";
import { CompareCars } from "@/components/tools/compare-cars";

export function ComparePageClient() {
  const params = useSearchParams();
  const initialIds = (params.get("cars") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, 3);

  return <CompareCars initialIds={initialIds} />;
}
