export interface BinarySearchStep {
  left: number;
  right: number;
  mid: number;
  found: boolean;
  compare: "less" | "equal" | "greater";
}

export function* binarySearchSteps(
  arr: number[],
  target: number
): Generator<BinarySearchStep> {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      yield { left, right, mid, found: true, compare: "equal" };
      return;
    }
    if (arr[mid] < target) {
      yield { left, right, mid, found: false, compare: "less" };
      left = mid + 1;
    } else {
      yield { left, right, mid, found: false, compare: "greater" };
      right = mid - 1;
    }
  }
  yield {
    left,
    right,
    mid: -1,
    found: false,
    compare: "greater",
  };
}

export function binarySearch(arr: number[], target: number): number {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
