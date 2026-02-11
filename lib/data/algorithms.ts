export type AlgorithmSlug =
  | "binary-search"
  | "quick-sort"
  | "bfs"
  | "merge-sort"
  | "fibonacci-dp";

export interface AlgorithmMeta {
  slug: AlgorithmSlug;
  title: string;
  description: string;
  complexity: string;
}

export const ALGORITHMS: AlgorithmMeta[] = [
  {
    slug: "binary-search",
    title: "Binary Search",
    description: "Find a target in a sorted array by repeatedly dividing the search interval in half.",
    complexity: "O(log n)",
  },
  {
    slug: "quick-sort",
    title: "Quick Sort",
    description: "Divide and conquer: pick a pivot, partition, then recursively sort subarrays.",
    complexity: "O(n log n)",
  },
  {
    slug: "bfs",
    title: "BFS (Breadth-First Search)",
    description: "Explore a graph level by level using a queue.",
    complexity: "O(V + E)",
  },
  {
    slug: "merge-sort",
    title: "Merge Sort",
    description: "Divide into halves, sort each half, then merge the sorted halves.",
    complexity: "O(n log n)",
  },
  {
    slug: "fibonacci-dp",
    title: "Fibonacci (DP vs Recursive)",
    description: "Compare recursive tree with dynamic programming table.",
    complexity: "Rec O(2^n) vs DP O(n)",
  },
];

export function getAlgorithmBySlug(slug: string): AlgorithmMeta | undefined {
  return ALGORITHMS.find((a) => a.slug === slug);
}
