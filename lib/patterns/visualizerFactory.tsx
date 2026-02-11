import type { ComponentType } from "react";
import type { AlgorithmSlug } from "@/lib/data/algorithms";
import { BinarySearchVisualizer } from "@/components/client/visualizers/BinarySearchVisualizer";
import { QuickSortVisualizer } from "@/components/client/visualizers/QuickSortVisualizer";
import { BFSVisualizer } from "@/components/client/visualizers/BFSVisualizer";
import { MergeSortVisualizer } from "@/components/client/visualizers/MergeSortVisualizer";
import { FibonacciVisualizer } from "@/components/client/visualizers/FibonacciVisualizer";

const visualizers: Partial<Record<AlgorithmSlug, ComponentType>> = {
  "binary-search": BinarySearchVisualizer,
  "quick-sort": QuickSortVisualizer,
  bfs: BFSVisualizer,
  "merge-sort": MergeSortVisualizer,
  "fibonacci-dp": FibonacciVisualizer,
};

export function getAlgorithmVisualizer(
  slug: AlgorithmSlug
): ComponentType | undefined {
  return visualizers[slug];
}
