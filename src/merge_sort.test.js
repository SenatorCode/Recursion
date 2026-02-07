import { mergeSort } from "./merge_sort";

describe("Merge Sorting", () => {
  test("It returns an empty array for an empty array input", () => {
    expect(mergeSort([])).toEqual([]);
  });

  test("It returns a single element array for a single element input", () => {
    expect(mergeSort([3])).toEqual([3]);
  });

  test("It return a sorted array", () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
  });

  test("It return a sorted array", () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
      0, 1, 1, 2, 3, 5, 8, 13,
    ]);
  });

  test("It return a sorted array", () => {
    expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
  });
});
