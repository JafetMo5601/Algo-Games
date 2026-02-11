export interface QuickSortStep {
  type: "pivot" | "partition" | "swap" | "done";
  array: number[];
  pivotIndex?: number;
  left?: number;
  right?: number;
  i?: number;
  j?: number;
}

function swap(arr: number[], i: number, j: number): void {
  [arr[i], arr[j]] = [arr[j], arr[i]];
}

export function* quickSortSteps(arr: number[]): Generator<QuickSortStep> {
  const a = [...arr];
  function* qs(l: number, r: number): Generator<QuickSortStep> {
    if (l >= r) return;
    const pivot = a[r];
    yield { type: "pivot", array: [...a], pivotIndex: r };
    let i = l;
    for (let j = l; j < r; j++) {
      if (a[j] <= pivot) {
        swap(a, i, j);
        yield { type: "swap", array: [...a], left: l, right: r, i, j };
        i++;
      }
    }
    swap(a, i, r);
    yield { type: "partition", array: [...a], pivotIndex: i, left: l, right: r };
    yield* qs(l, i - 1);
    yield* qs(i + 1, r);
  }
  yield* qs(0, a.length - 1);
  yield { type: "done", array: [...a] };
}
