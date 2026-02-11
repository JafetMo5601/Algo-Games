export interface MergeSortStep {
  type: "divide" | "merge" | "done";
  array: number[];
  left?: number;
  mid?: number;
  right?: number;
  leftArr?: number[];
  rightArr?: number[];
}

export function* mergeSortSteps(arr: number[]): Generator<MergeSortStep> {
  const a = [...arr];
  function* merge(l: number, m: number, r: number): Generator<MergeSortStep> {
    const leftArr = a.slice(l, m + 1);
    const rightArr = a.slice(m + 1, r + 1);
    yield {
      type: "merge",
      array: [...a],
      left: l,
      mid: m,
      right: r,
      leftArr: [...leftArr],
      rightArr: [...rightArr],
    };
    let i = 0,
      j = 0,
      k = l;
    while (i < leftArr.length && j < rightArr.length) {
      if (leftArr[i] <= rightArr[j]) a[k++] = leftArr[i++];
      else a[k++] = rightArr[j++];
    }
    while (i < leftArr.length) a[k++] = leftArr[i++];
    while (j < rightArr.length) a[k++] = rightArr[j++];
  }
  function* ms(l: number, r: number): Generator<MergeSortStep> {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    yield { type: "divide", array: [...a], left: l, mid: m, right: r };
    yield* ms(l, m);
    yield* ms(m + 1, r);
    yield* merge(l, m, r);
  }
  yield* ms(0, a.length - 1);
  yield { type: "done", array: [...a] };
}
