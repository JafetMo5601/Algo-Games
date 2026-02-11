"use client";

import { useEffect, useState } from "react";

const observer = (() => {
  const listeners: Array<(step: string) => void> = [];
  return {
    subscribe(fn: (step: string) => void) {
      listeners.push(fn);
      return () => {
        const i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    },
    emit(step: string) {
      listeners.forEach((fn) => fn(step));
    },
  };
})();

export function ObserverDemo() {
  const [steps, setSteps] = useState<string[]>([]);

  useEffect(() => {
    const unsub = observer.subscribe((step) => {
      setSteps((s) => [...s, step]);
    });
    return unsub;
  }, []);

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-4">
      <p className="mb-2 text-sm text-muted">
        Observer: UI subscribes to events; clicking emits steps.
      </p>
      <button
        type="button"
        onClick={() => observer.emit(`Step ${steps.length + 1}`)}
        className="rounded bg-accent px-3 py-1 text-sm text-white"
      >
        Emit step
      </button>
      <ul className="mt-3 list-inside list-disc text-sm">
        {steps.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
        {steps.length === 0 && <li className="text-muted">No events yet.</li>}
      </ul>
    </div>
  );
}
