"use client";

import { useCallback, useEffect, useState } from "react";
import { fibDPSteps } from "@/lib/algorithms/fibonacci";

const N = 8;

export function FibonacciVisualizer() {
  const [step, setStep] = useState<{ type: string; n: number; table: number[] } | null>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setStep({ type: "fill", n: 0, table: [0, 1] });
  }, []);

  const run = useCallback(() => {
    setRunning(true);
    const gen = fibDPSteps(N);
    const id = setInterval(() => {
      const next = gen.next();
      if (next.done) {
        setRunning(false);
        clearInterval(id);
        return;
      }
      setStep(next.value);
    }, 400);
    return () => clearInterval(id);
  }, []);

  const table = step?.table ?? [0, 1];

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <p className="mb-2 text-sm text-muted">Fibonacci DP table (n={N})</p>
      <button
        type="button"
        onClick={run}
        disabled={running}
        className="mb-4 rounded bg-accent px-3 py-1 text-sm text-white hover:opacity-90 disabled:opacity-50"
      >
        {running ? "Running…" : "Run DP"}
      </button>
      <div className="flex flex-wrap gap-2">
        {table.map((val, i) => (
          <div
            key={i}
            className="flex h-10 w-10 items-center justify-center rounded border border-accent bg-accent/10 text-sm"
          >
            {val}
          </div>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted">
        fib({step?.n ?? 0}) = {step?.table?.[step.n] ?? "-"}
      </p>
    </div>
  );
}
