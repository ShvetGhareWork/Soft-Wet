---
title: Dynamic Programming & 0/1 Knapsack
summary: Principle of optimality, overlapping subproblems, memoization vs. bottom-up iterative DP table construction, and O(n) traceback for 0/1 Knapsack.
section: Stage 9: Manhattan Finish — Dynamic Programming
order: 24
lecture: Lec 37 & Lec 38 • IITD Naveen Garg
complexity: Naive Recursive: O(2^n); Memoized / Iterative DP: O(cn); Traceback: O(n)
---

## Key points
- **DP vs. Greedy**: Both break a problem into a sequence of decisions, but Greedy locks in one choice forever, while DP evaluates **all** choices and reuses subproblem answers.
- **Principle of Optimality**: No matter what first decision you make, the remaining decisions must form an optimal solution for the resulting subproblem. DP only works when this holds.
- **6-Step DP Recipe**: (1) Break into decisions, (2) Define state, (3) Check principle of optimality, (4) Write recurrence, (5) Fill table bottom-up (preferred over recursion), (6) Traceback to recover choices.
- **Stopping Rework**: Plain recursion on 0/1 Knapsack takes `O(2^n)` because it solves the same `(i, y)` states repeatedly. Caching (`fArray`) or bottom-up DP (`f[][]`) cuts this to `O(cn)` for integer weights/capacity.
- **Pseudopolynomial Catch**: `O(cn)` is only fast when `c` is reasonable. If `c = 10⁶` and `n = 3`, brute force (`2³ = 8`) beats `O(cn)` (`3 × 10⁶`).

## Details



![Dynamic Programming & 0/1 Knapsack Diagram](/diagrams/dsa/dynamic-programming.svg)
### 1. State & Principle of Optimality (0/1 Knapsack)
Maximize `∑(i = 1 to n) pᵢxᵢ` subject to `∑(i = 1 to n) wᵢxᵢ ≤ c` and `xᵢ ∈ {0, 1}`.
- **State `(i, y)`**: Items `i..n` are still available, and remaining capacity is `y`.
- **Why Principle of Optimality holds**: Suppose `x₁, ..., xₙ` is optimal.
  - If `x₁ = 0`, then `x₂, ..., xₙ` **must** be optimal for state `(2, c)`—otherwise we could swap in a better `x₂..xₙ` and beat the optimal solution.
  - If `x₁ = 1`, then `x₂, ..., xₙ` **must** be optimal for state `(2, c - w₁)` for the exact same reason.

### 2. The Recurrence
Let `f(i, y)` = max profit for state `(i, y)`. We want `f(1, c)`:
- **Base Case (`i = n`, last item)**:
  - `f(n, y) = 0` if `y < wₙ`
  - `f(n, y) = pₙ` if `y ≥ wₙ`
- **Recursive Step (`1 ≤ i < n`)**:
  - If `y < wᵢ` (item `i` doesn't fit): `f(i, y) = f(i + 1, y)`
  - If `y ≥ wᵢ` (try skipping vs. taking item `i`):
    `f(i, y) = max(f(i + 1, y), f(i + 1, y - wᵢ) + pᵢ)`

### 3. Comparing Implementations

| Approach | Time | Space | Notes |
| :--- | :--- | :--- | :--- |
| Naive Recursion | `O(2^n)` | `O(n)` stack | Recomputes identical `(i, y)` states |
| Top-Down Memoization (`fArray`) | `O(cn)` | `O(cn)` | Fills `fArray[1..n][0..c]` on demand; skips unreachable states |
| Bottom-Up Iterative (`f[][]`) | `O(cn)` | `O(cn)` | No recursion overhead; fastest in practice |

```java
// Bottom-Up Iterative 0/1 Knapsack (Lec 38, 1-indexed arrays w[1..n], p[1..n])
public static int knapsack(int[] w, int[] p, int n, int c, int[][] f) {
    int yMax = Math.min(w[n] - 1, c);
    for (int y = 0; y <= yMax; y++) f[n][y] = 0;
    for (int y = w[n]; y <= c; y++)  f[n][y] = p[n];

    for (int i = n - 1; i > 1; i--) {
        yMax = Math.min(w[i] - 1, c);
        for (int y = 0; y <= yMax; y++) {
            f[i][y] = f[i + 1][y];
        }
        for (int y = w[i]; y <= c; y++) {
            f[i][y] = Math.max(f[i + 1][y], f[i + 1][y - w[i]] + p[i]);
        }
    }

    f[1][c] = f[2][c];
    if (c >= w[1]) {
        f[1][c] = Math.max(f[1][c], f[2][c - w[1]] + p[1]);
    }
    return f[1][c];
}
```

### 4. `O(n)` Traceback (Recovering Which Items Were Picked)
Start at `(i = 1, y = c)`:
- For `i = 1` to `n - 1`:
  - If `f[i][y] == f[i + 1][y]`, item `i` was skipped (`xᵢ = 0`, `y` stays the same).
  - Else, item `i` was taken (`xᵢ = 1`, set `y = y - wᵢ`).
- For `i = n`: `xₙ = 1` if `f[n][y] > 0`, else `0`.

## Interview trap
0/1 Knapsack DP is **pseudopolynomial** (`O(cn)`), not truly polynomial—if `c` is huge (e.g., `c = 10⁶`) and `n = 3`, the `O(cn)` table is much slower and larger than `O(2^n)` brute force. Also, notice in the bottom-up code above that row `1` only needs `f[1][c]`, not the entire `0..c` range.
