export interface GraphEdge {
  from: number;
  to: number;
}

export interface BFSStep {
  current: number;
  queue: number[];
  visited: number[];
  level: number;
}

export function* bfsSteps(
  adj: number[][],
  start: number
): Generator<BFSStep> {
  const visited: number[] = [];
  const queue = [start];
  visited.push(start);
  let level = 0;
  yield { current: start, queue: [...queue], visited: [...visited], level };
  while (queue.length > 0) {
    const current = queue.shift()!;
    const idx = visited.indexOf(current);
    const levelNow = idx >= 0 ? Math.floor(idx / 2) : 0;
    for (const neighbor of adj[current] || []) {
      if (!visited.includes(neighbor)) {
        visited.push(neighbor);
        queue.push(neighbor);
        yield {
          current: neighbor,
          queue: [...queue],
          visited: [...visited],
          level: levelNow + 1,
        };
      }
    }
  }
}

export function buildAdjacencyList(
  n: number,
  edges: GraphEdge[]
): number[][] {
  const adj: number[][] = Array.from({ length: n }, () => []);
  for (const { from, to } of edges) {
    if (!adj[from].includes(to)) adj[from].push(to);
    if (!adj[to].includes(from)) adj[to].push(from);
  }
  return adj;
}
