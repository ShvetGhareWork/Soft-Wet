---
title: Divide and Conquer Paradigm
summary: Recursive decomposition into balanced subproblems, illustrated by Defective Chessboard Tiling, simultaneous Min-Max in ⌈3n/2⌉ − 2 comparisons, and linear-time heap/loser-tree initialization.
section: Stage 6: Kansas & Chicago — Sorting, Selection & D&C
order: 17
lecture: Lec 34 • IITD Naveen Garg
complexity: Chessboard Tiling: Θ(4^k) = Θ(n²); Min-Max: ⌈3n/2⌉ − 2 comparisons; Heap Init: O(n)
---

## Key points
- **Core Idea**: Solve small inputs directly (base case). For large inputs, split into `k ≥ 2` smaller, roughly equal subproblems, solve each recursively, and combine their answers.
- **Balance Matters**: Splits of roughly equal size (`⌊n / 2⌋` and `⌈n / 2⌉`) give the best performance.
- **Defective Chessboard Tiling**: An `n × n` (`n = 2^k`) board with 1 missing square can always be tiled with `(n² - 1) / 3` L-shaped triominoes by placing 1 triomino at the center to make all 4 quadrants defective.
- **Simultaneous Min & Max**: Pairing elements first cuts comparisons from `2n - 3` (naive) down to `⌈3n / 2⌉ - 2`.
- **Linear-Time Tree Initialization**: Both binary heaps and loser trees can be built bottom-up / via D&C in `O(n)` time.

## Details



![Divide and Conquer Paradigm Diagram](/diagrams/dsa/divide-and-conquer.svg)
### 1. The 4-Step Divide & Conquer Recipe
1. **Base Case**: If the input is small enough (e.g., `n ≤ 2` for Min-Max, `n ≤ 10` for Sorting), solve it directly.
2. **Divide**: Split the problem into `k ≥ 2` smaller subproblems of roughly equal size.
3. **Conquer**: Solve each subproblem recursively.
4. **Combine**: Merge the subproblem answers into the final answer.

In the **recursion tree**, the **downward pass** splits the problem down to base cases, and the **upward pass** combines answers back up to the root.

### 2. Tiling a Defective Chessboard
- **Goal**: Tile a `2^k × 2^k` board (with 1 defective square) using L-shaped **triominoes** (each covers 3 squares).
- **How it works**:
  1. **Base case (`k = 0`, `1 × 1` board)**: Needs `0` triominoes.
  2. **Divide**: Split the `2^k × 2^k` board into four `2^(k - 1) × 2^(k - 1)` quadrants. One quadrant already has the defective square.
  3. **Make all 4 defective**: Place **1 triomino** right at the center so it covers 1 corner square in each of the other 3 quadrants. Now all 4 quadrants are `2^(k - 1) × 2^(k - 1)` boards with 1 missing square!
  4. **Conquer**: Recursively tile all 4 quadrants.
- **Complexity**:
  - `t(0) = d`, `t(k) = 4t(k - 1) + c`
  - Solves to `t(k) = Θ(4^k) = Θ(n²)`, which is optimal since we place `(n² - 1) / 3` triominoes.

### 3. Finding Min and Max Simultaneously
- **Naive way**: Find max in `n - 1` comparisons, then min of the rest in `n - 2` comparisons → `2n - 3` comparisons.
- **D&C way**:
  - Base case (`n ≤ 2`): Takes at most `1` comparison (`c(0) = c(1) = 0`, `c(2) = 1`).
  - Split into `⌊n / 2⌋` and `⌈n / 2⌉`, get `(min, max)` of each, then combine with `2` comparisons (`min` of mins, `max` of maxes).
  - Recurrence: `c(n) = c(⌊n / 2⌋) + c(⌈n / 2⌉) + 2 → ⌈3n / 2⌉ - 2` comparisons.
- **Why pairing works (Iterative version)**:
  - Compare elements in pairs (`⌊n / 2⌋` comparisons) to get a "smaller" and "larger" candidate per pair.
  - Update global `min` using only the smaller candidates (`⌈n / 2⌉ - 1` comparisons).
  - Update global `max` using only the larger candidates (`⌈n / 2⌉ - 1` comparisons).
  - Total: `⌊n / 2⌋ + 2(⌈n / 2⌉ - 1) = ⌈3n / 2⌉ - 2` comparisons (about 3 comparisons per 2 elements).

```java
// Iterative Min-Max in ceil(3n / 2) - 2 comparisons
public static int[] minMax(int[] a) {
    int n = a.length;
    if (n == 0) {
        throw new IllegalArgumentException("Array must be non-empty");
    }
    int min, max, start;
    if (n % 2 == 1) {
        min = a[0];
        max = a[0];
        start = 1;
    } else {
        if (a[0] < a[1]) {
            min = a[0];
            max = a[1];
        } else {
            min = a[1];
            max = a[0];
        }
        start = 2;
    }
    for (int i = start; i < n; i += 2) {
        int localMin, localMax;
        if (a[i] < a[i + 1]) {
            localMin = a[i];
            localMax = a[i + 1];
        } else {
            localMin = a[i + 1];
            localMax = a[i];
        }
        if (localMin < min) min = localMin;
        if (localMax > max) max = localMax;
    }
    return new int[]{min, max};
}
```

### 4. Linear-Time Heap & Loser Tree Initialization
- **Binary Heap**: Recursively heapify left and right subtrees, then trickle down at the root:
  `t(n) = 2t(n / 2) + d · height = O(n)`
- **Loser Tree**: Recursively initialize left and right subtrees, compare their winners in `O(1)` time, store the loser at the root, and return the winner:
  `t(n) = 2t(n / 2) + d = O(n)`

## Interview trap
When solving `c(n) = 2c(n / 2) + 2` for Min-Max, remember the base case `c(2) = 1` (not `2`). That gives `(3 / 2)n - 2` for powers of 2, not `2n - 2`. In the iterative version when `n` is odd, set `min = max = a[0]` first and pair the remaining `n - 1` elements to hit the exact `⌈3n / 2⌉ - 2` bound.
