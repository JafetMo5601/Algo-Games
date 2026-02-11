"use client";

import { useEffect, useState } from "react";

const playerState = (() => {
  let step = 0;
  let speed = 1;
  const listeners: Array<() => void> = [];
  return {
    getStep: () => step,
    getSpeed: () => speed,
    setStep(s: number) {
      step = s;
      listeners.forEach((fn) => fn());
    },
    setSpeed(s: number) {
      speed = s;
      listeners.forEach((fn) => fn());
    },
    subscribe(fn: () => void) {
      listeners.push(fn);
      return () => {
        const i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    },
  };
})();

function usePlayerState() {
  const [, setTick] = useState(0);
  useEffect(() => {
    return playerState.subscribe(() => setTick((t) => t + 1));
  }, []);
  return {
    step: playerState.getStep(),
    speed: playerState.getSpeed(),
    setStep: playerState.setStep,
    setSpeed: playerState.setSpeed,
  };
}

export function SingletonDemo() {
  const { step, speed, setStep, setSpeed } = usePlayerState();
  return (
    <div className="rounded-lg border border-border bg-surface-hover/50 p-4">
      <p className="mb-2 text-sm text-muted">
        Singleton: one global player state shared by all components.
      </p>
      <div className="flex gap-4">
        <div>
          <label className="text-xs text-muted">Step</label>
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            className="ml-2 w-16 rounded border border-border bg-surface px-2 py-1 text-sm"
          />
        </div>
        <div>
          <label className="text-xs text-muted">Speed</label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.5"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="ml-2"
          />
          <span className="ml-1 text-sm">{speed}x</span>
        </div>
      </div>
      <p className="mt-2 text-xs text-muted">Same state is used by visualizer controls.</p>
    </div>
  );
}
