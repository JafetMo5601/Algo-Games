export interface FibRecursiveStep {
  type: "call" | "return";
  n: number;
  result?: number;
  depth: number;
}

export interface FibDPStep {
  type: "fill";
  n: number;
  table: number[];
}

export function* fibRecursiveSteps(
  n: number
): Generator<FibRecursiveStep> {
  function* fib(n: number, depth: number): Generator<FibRecursiveStep> {
    yield { type: "call", n, depth };
    if (n <= 1) {
      yield { type: "return", n, result: n, depth };
      return;
    }
    const gen1 = fib(n - 1, depth + 1);
    for (const step of gen1) yield step;
    const gen2 = fib(n - 2, depth + 1);
    for (const step of gen2) yield step;
    yield { type: "return", n, result: 0, depth };
  }
  yield* fib(n, 0);
}

export function* fibDPSteps(n: number): Generator<FibDPStep> {
  const table = new Array(n + 1).fill(0);
  table[0] = 0;
  table[1] = 1;
  yield { type: "fill", n: 0, table: [...table] };
  yield { type: "fill", n: 1, table: [...table] };
  for (let i = 2; i <= n; i++) {
    table[i] = table[i - 1] + table[i - 2];
    yield { type: "fill", n: i, table: [...table] };
  }
}
