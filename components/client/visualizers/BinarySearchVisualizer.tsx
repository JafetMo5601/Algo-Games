"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { binarySearchSteps } from "@/lib/algorithms/binarySearch";
import type { BinarySearchStep } from "@/lib/algorithms/binarySearch";

const INITIAL_ARRAY = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19];
const TARGET = 13;

export function BinarySearchVisualizer() {
  const steps = useMemo(() => {
    const list: BinarySearchStep[] = [];
    const gen = binarySearchSteps(INITIAL_ARRAY, TARGET);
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
  const total = steps.length;
  const isDone = step?.found ?? false;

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
    const t = setInterval(goNext, 700);
    return () => clearInterval(t);
  }, [isPlaying, stepIndex, total, goNext]);

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="text-sm text-muted">Objetivo: {TARGET}</span>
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

      <div className="flex flex-wrap gap-2">
        {INITIAL_ARRAY.map((val, i) => {
          const isLeft = step?.left === i;
          const isRight = step?.right === i;
          const isMid = step?.mid === i;
          const isFound = step?.found && step?.mid === i;
          return (
            <div
              key={`${stepIndex}-${i}-${val}`}
              className={`flex h-10 w-10 items-center justify-center rounded border text-sm font-medium transition-all duration-300
                ${isFound ? "border-green-500 bg-green-500/20" : ""}
                ${isMid && !isFound ? "border-accent bg-accent/20" : ""}
                ${isLeft ? "border-blue-500 bg-blue-500/10" : ""}
                ${isRight ? "border-orange-500 bg-orange-500/10" : ""}
                ${!step ? "border-border bg-surface-hover" : ""}
                ${!isLeft && !isRight && !isMid && !isFound && step ? "border-border bg-surface-hover opacity-70" : ""}
              `}
            >
              {val}
            </div>
          );
        })}
      </div>

      {step && (
        <p className="mt-3 text-sm text-muted">
          left={step.left} right={step.right} mid={step.mid}{" "}
          {step.found ? "· ¡Encontrado!" : step.compare}
        </p>
      )}
      {isDone && (
        <p className="mt-2 text-sm font-medium text-green-600 dark:text-green-400">
          Objetivo en índice {step?.mid}.
        </p>
      )}
    </div>
  );
}
