"use client";

import { useCallback, useEffect, useState } from "react";
import { bfsSteps, buildAdjacencyList } from "@/lib/algorithms/bfs";

const EDGES = [
  { from: 0, to: 1 },
  { from: 0, to: 2 },
  { from: 1, to: 3 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
];
const ADJ = buildAdjacencyList(5, EDGES);
const START = 0;

export function BFSVisualizer() {
  const [step, setStep] = useState<{
    current: number;
    visited: number[];
    queue: number[];
  } | null>(null);
  const [running, setRunning] = useState(false);

  const run = useCallback(() => {
    setRunning(true);
    const gen = bfsSteps(ADJ, START);
    const id = setInterval(() => {
      const next = gen.next();
      if (next.done) {
        setRunning(false);
        clearInterval(id);
        return;
      }
      setStep(next.value);
    }, 700);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setStep({ current: START, visited: [START], queue: [START] });
  }, []);

  const positions = [
    { x: 50, y: 20 },
    { x: 20, y: 50 },
    { x: 80, y: 50 },
    { x: 50, y: 70 },
    { x: 50, y: 95 },
  ];

  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <button
        type="button"
        onClick={run}
        disabled={running}
        className="mb-4 rounded bg-accent px-3 py-1 text-sm text-white hover:opacity-90 disabled:opacity-50"
      >
        {running ? "Running…" : "Run BFS from 0"}
      </button>
      <div className="relative h-48 w-full overflow-hidden rounded bg-surface-hover/50">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          {EDGES.map((e, i) => (
            <line
              key={i}
              x1={positions[e.from].x}
              y1={positions[e.from].y}
              x2={positions[e.to].x}
              y2={positions[e.to].y}
              stroke="var(--border)"
              strokeWidth="1"
            />
          ))}
          {positions.map((pos, i) => {
            const visited = step?.visited.includes(i);
            const current = step?.current === i;
            return (
              <g key={i}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r="8"
                  fill={current ? "var(--accent)" : visited ? "#22c55e" : "var(--surface)"}
                  stroke="var(--foreground)"
                  strokeWidth="1"
                />
                <text
                  x={pos.x}
                  y={pos.y + 1}
                  textAnchor="middle"
                  fontSize="5"
                  fill="var(--foreground)"
                >
                  {i}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-sm text-muted">
        Visited: [{step?.visited.join(", ") ?? ""}] Queue: [
        {step?.queue.join(", ") ?? ""}]
      </p>
    </div>
  );
}
