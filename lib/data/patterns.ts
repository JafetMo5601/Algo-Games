export type PatternSlug =
  | "strategy"
  | "observer"
  | "singleton"
  | "factory"
  | "state";

export interface PatternMeta {
  slug: PatternSlug;
  title: string;
  description: string;
}

export const PATTERNS: PatternMeta[] = [
  {
    slug: "strategy",
    title: "Strategy",
    description: "Interchangeable algorithms (e.g. QuickSort vs MergeSort) in the same component.",
  },
  {
    slug: "observer",
    title: "Observer",
    description: "Event system for progress and step completion; UI and logic subscribe.",
  },
  {
    slug: "singleton",
    title: "Singleton",
    description: "Single global state for player (step, speed) shared by controls and visualizer.",
  },
  {
    slug: "factory",
    title: "Factory",
    description: "Get the right visualizer component by algorithm slug.",
  },
  {
    slug: "state",
    title: "State",
    description: "State machine for lesson flow: idle → playing → paused → completed.",
  },
];

export function getPatternBySlug(slug: string): PatternMeta | undefined {
  return PATTERNS.find((p) => p.slug === slug);
}
