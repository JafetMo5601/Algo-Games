"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { mergeSortSteps } from "@/lib/algorithms/mergeSort";
import type { MergeSortStep } from "@/lib/algorithms/mergeSort";

const INITIAL = [38, 27, 43, 3, 9, 82, 10];

export function MergeSortVisualizer() {
  const steps = useMemo(() => {
    const list: MergeSortStep[] = [];
    const gen = mergeSortSteps(INITIAL);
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
  const arr = step?.array ?? INITIAL;
  const total = steps.length;
  const isDone = step?.type === "done";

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
    const t = setInterval(goNext, 600);
    return () => clearInterval(t);
  }, [isPlaying, stepIndex, total, goNext]);

  const getCellStyle = (index: number) => {
    if (!step) return "border-border bg-accent/10";
    const { type, left, mid, right } = step;
    if (type === "divide" && left !== undefined && mid !== undefined && right !== undefined) {
      if (index >= left && index <= mid) return "border-blue-500 bg-blue-500/30";
      if (index > mid && index <= right) return "border-amber-500 bg-amber-500/30";
    }
    if (type === "merge" && left !== undefined && right !== undefined) {
      if (index >= left && index <= right) return "border-green-500 bg-green-500/30";
    }
    if (type === "done") return "border-green-500/50 bg-green-500/20";
    return "border-border bg-accent/10";
  };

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

      <div className="flex flex-wrap gap-1.5">
        {arr.map((v, i) => (
          <div
            key={`${stepIndex}-${i}-${v}`}
            className={`flex h-9 w-9 items-center justify-center rounded border text-sm font-medium transition-all duration-300 ${getCellStyle(i)}`}
          >
            {v}
          </div>
        ))}
      </div>

      <p className="mt-3 text-sm text-muted">
        {step?.type === "divide" && "Dividir: mitad izquierda (azul) y derecha (ámbar)."}
        {step?.type === "merge" && "Fusionar: uniendo subarrays ordenados (verde)."}
        {step?.type === "done" && "Ordenado."}
        {!step?.type && "Inicio."}
      </p>
    </div>
  );
}
