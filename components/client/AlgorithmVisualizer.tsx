"use client";

import { Suspense } from "react";
import { getAlgorithmVisualizer } from "@/lib/patterns/visualizerFactory";
import type { AlgorithmSlug } from "@/lib/data/algorithms";

export function AlgorithmVisualizer({ slug }: { slug: AlgorithmSlug }) {
  const Viz = getAlgorithmVisualizer(slug);
  if (!Viz) return <p className="text-muted">Visualization not found.</p>;
  return (
    <Suspense
      fallback={
        <div className="flex h-64 items-center justify-center rounded-lg border border-border bg-surface-hover">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
        </div>
      }
    >
      <Viz />
    </Suspense>
  );
}
