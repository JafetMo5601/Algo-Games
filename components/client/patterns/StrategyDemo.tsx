"use client";

import { useState } from "react";

type SortStrategy = "quick" | "merge";

// Estrategia A: QuickSort (pivot = último, partición in-place conceptual)
function sortQuick(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = arr.filter((_, i) => i < arr.length - 1 && arr[i]! <= pivot);
  const right = arr.filter((_, i) => i < arr.length - 1 && arr[i]! > pivot);
  return [...sortQuick(left), pivot, ...sortQuick(right)];
}

// Estrategia B: MergeSort (dividir por la mitad, fusionar ordenado)
function merge(left: number[], right: number[]): number[] {
  const out: number[] = [];
  let i = 0,
    j = 0;
  while (i < left.length && j < right.length) {
    out.push(left[i]! <= right[j]! ? left[i++]! : right[j++]!);
  }
  return out.concat(left.slice(i)).concat(right.slice(j));
}

function sortMerge(arr: number[]): number[] {
  if (arr.length <= 1) return arr;
  const m = Math.floor(arr.length / 2);
  return merge(sortMerge(arr.slice(0, m)), sortMerge(arr.slice(m)));
}

// El patrón Strategy: un mismo "cliente" usa una u otra estrategia sin cambiar código.
const strategies: Record<SortStrategy, (arr: number[]) => number[]> = {
  quick: sortQuick,
  merge: sortMerge,
};

const strategyLabels: Record<SortStrategy, string> = {
  quick: "QuickSort (pivot = último, particiona y recursión)",
  merge: "MergeSort (divide por mitad, fusiona ordenado)",
};

export function StrategyDemo() {
  const [strategy, setStrategy] = useState<SortStrategy>("quick");
  const [input] = useState([3, 1, 4, 1, 5, 9, 2, 6]);
  const result = strategies[strategy]([...input]);

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-4">
      <h3 className="mb-2 font-semibold text-foreground">
        ¿Qué es el patrón Strategy?
      </h3>
      <p className="mb-4 text-sm text-muted">
        Permite intercambiar el <strong>algoritmo</strong> (la estrategia) en
        tiempo de ejecución sin cambiar el componente. Aquí el mismo
        &quot;ordenador&quot; usa QuickSort o MergeSort según el botón que
        elijas; la interfaz no cambia, solo el resultado depende de la
        estrategia activa.
      </p>

      <p className="mb-2 text-sm font-medium text-foreground">
        Estrategia activa:
      </p>
      <div className="mb-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setStrategy("quick")}
          className={`rounded px-3 py-1.5 text-sm ${strategy === "quick" ? "bg-accent text-white" : "border border-border bg-surface hover:bg-surface-hover"}`}
        >
          QuickSort
        </button>
        <button
          type="button"
          onClick={() => setStrategy("merge")}
          className={`rounded px-3 py-1.5 text-sm ${strategy === "merge" ? "bg-accent text-white" : "border border-border bg-surface hover:bg-surface-hover"}`}
        >
          MergeSort
        </button>
      </div>
      <p className="mb-1 text-xs text-muted">{strategyLabels[strategy]}</p>

      <div className="mt-4 rounded border border-border bg-surface p-3">
        <p className="text-sm">
          <span className="text-muted">Entrada:</span> [{" "}
          {input.join(", ")} ] →{" "}
          <span className="text-muted">Resultado:</span> [{" "}
          <span className="font-medium text-foreground">{result.join(", ")}</span>{" "}
          ]
        </p>
      </div>
      <p className="mt-2 text-xs text-muted">
        Mismo input, mismo componente; al cambiar de estrategia el resultado se
        recalcula con el otro algoritmo (Strategy).
      </p>
    </div>
  );
}
