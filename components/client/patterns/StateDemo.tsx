"use client";

import { useState } from "react";

type LessonState = "idle" | "playing" | "paused" | "completed";

export function StateDemo() {
  const [state, setState] = useState<LessonState>("idle");

  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-4">
      <p className="mb-2 text-sm text-muted">
        State pattern: lesson flow (idle → playing → paused → completed).
      </p>
      <p className="mb-2 font-mono text-sm">Current state: {state}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setState("playing")}
          disabled={state === "playing"}
          className="rounded bg-accent px-3 py-1 text-sm text-white disabled:opacity-50"
        >
          Play
        </button>
        <button
          type="button"
          onClick={() => setState("paused")}
          disabled={state !== "playing"}
          className="rounded border border-border bg-surface px-3 py-1 text-sm disabled:opacity-50"
        >
          Pause
        </button>
        <button
          type="button"
          onClick={() => setState("completed")}
          className="rounded bg-green-600 px-3 py-1 text-sm text-white"
        >
          Complete
        </button>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="rounded border border-border px-3 py-1 text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
