"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { quickSortSteps } from "@/lib/algorithms/quickSort";
import type { QuickSortStep } from "@/lib/algorithms/quickSort";

const INITIAL = [64, 34, 25, 12, 22, 11, 90];

const BAR_AREA_HEIGHT = 140;
const MIN_BAR_HEIGHT = 12;

type StepWithInitial = QuickSortStep | { type: "initial"; array: number[] };

export function QuickSortVisualizer() {
  const steps = useMemo(() => {
    const list: StepWithInitial[] = [
      { type: "initial", array: [...INITIAL] },
    ];
    const gen = quickSortSteps(INITIAL);
    let next = gen.next();
    while (!next.done) {
      list.push(next.value);
      next = gen.next();
    }
    return list;
  }, []);

  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const step = steps[stepIndex];
  // Ensure we always have a valid array
  const arr = (step?.array && step.array.length > 0) ? step.array : INITIAL;
  const total = steps.length;
  // Use the current array to calculate max, but fallback to INITIAL for initial state
  const maxVal = arr.length > 0 ? Math.max(...arr, 1) : Math.max(...INITIAL, 1);

  const goNext = useCallback(() => {
    setStepIndex((i) => Math.min(i + 1, total - 1));
  }, [total]);
  const goPrev = useCallback(() => {
    setStepIndex((i) => Math.max(i - 1, 0));
  }, []);
  const reset = useCallback(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (!isPlaying || stepIndex >= total - 1) {
      if (stepIndex >= total - 1) setIsPlaying(false);
      return;
    }
    const t = setInterval(goNext, 500);
    return () => clearInterval(t);
  }, [isPlaying, stepIndex, total, goNext]);

  const getBarStyle = (index: number) => {
    if (!step || step.type === "initial") {
      // Make initial state bars clearly visible with solid color and border
      return "bg-accent border border-accent/30";
    }
    const { type, pivotIndex, left, right, i, j } = step;
    if (pivotIndex === index) return "bg-amber-500 border border-amber-600";
    if (left !== undefined && right !== undefined && index >= left && index <= right) {
      if (type === "swap" && (index === i || index === j)) return "bg-green-500 border border-green-600";
      return "bg-accent/80 border border-accent/40";
    }
    return "bg-accent/50 border border-accent/30";
  };

  const barHeight = (v: number) =>
    Math.max(MIN_BAR_HEIGHT, (v / maxVal) * (BAR_AREA_HEIGHT - 4));

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={reset}
          className="rounded border border-border bg-surface px-2 py-1 text-sm hover:bg-surface-hover"
        >
          Reiniciar
        </button>
        <button
          type="button"
          onClick={goPrev}
          disabled={stepIndex === 0}
          className="rounded border border-border bg-surface px-2 py-1 text-sm hover:bg-surface-hover disabled:opacity-50"
        >
          Anterior
        </button>
        <button
          type="button"
          onClick={goNext}
          disabled={stepIndex >= total - 1}
          className="rounded border border-border bg-surface px-2 py-1 text-sm hover:bg-surface-hover disabled:opacity-50"
        >
          Siguiente
        </button>
        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          disabled={stepIndex >= total - 1}
          className="rounded bg-accent px-2 py-1 text-sm text-white hover:opacity-90 disabled:opacity-50"
        >
          {isPlaying ? "Pausar" : "Reproducir"}
        </button>
        <span className="text-sm text-muted">
          Paso {stepIndex + 1} de {total}
        </span>
      </div>

      <div
        className="flex items-end gap-1 border-b border-border"
        style={{ height: BAR_AREA_HEIGHT, minHeight: BAR_AREA_HEIGHT }}
      >
        {arr.length > 0 ? (
          arr.map((v, i) => {
            const height = barHeight(v);
            return (
              <div
                key={`${stepIndex}-${i}-${v}`}
                className={`w-8 rounded-t transition-all duration-300 ${getBarStyle(i)} flex-shrink-0`}
                style={{ 
                  height: `${height}px`,
                  minHeight: `${MIN_BAR_HEIGHT}px`
                }}
                title={`[${i}] = ${v}`}
              />
            );
          })
        ) : (
          <div className="text-muted text-sm">Cargando...</div>
        )}
      </div>

      <p className="mt-3 text-sm font-medium text-foreground">
        {step?.type === "initial" && "Estado inicial (sin ordenar)."}
        {step?.type === "pivot" && "Pivot (ámbar) = último del segmento."}
        {step?.type === "swap" && "Intercambio: elemento ≤ pivot a la izquierda (verde)."}
        {step?.type === "partition" && "Partición lista; pivot en su posición final."}
        {step?.type === "done" && "Resultado final: array ordenado."}
      </p>
    </div>
  );
}
