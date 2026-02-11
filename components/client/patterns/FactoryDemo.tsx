"use client";

import { useState } from "react";
import { getAlgorithmVisualizer } from "@/lib/patterns/visualizerFactory";
import type { AlgorithmSlug } from "@/lib/data/algorithms";

const ALGOS: AlgorithmSlug[] = [
  "binary-search",
  "quick-sort",
  "bfs",
  "merge-sort",
  "fibonacci-dp",
];

export function FactoryDemo() {
  const [slug, setSlug] = useState<AlgorithmSlug>("binary-search");
  const Viz = getAlgorithmVisualizer(slug);

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-4">
      <p className="mb-2 text-sm text-muted">
        El Factory devuelve el componente visualizador correcto según el slug.
        Abajo puedes elegir un algoritmo y usar <strong>Anterior / Siguiente /
        Reproducir</strong> para ver el progreso paso a paso.
      </p>
      <select
        value={slug}
        onChange={(e) => setSlug(e.target.value as AlgorithmSlug)}
        className="rounded border border-border bg-surface px-3 py-1 text-sm"
      >
        {ALGOS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <div className="mt-3 min-h-[180px] rounded border border-border bg-surface p-2">
        {Viz ? <Viz /> : <p className="text-muted">Elige un algoritmo</p>}
      </div>
    </div>
  );
}
