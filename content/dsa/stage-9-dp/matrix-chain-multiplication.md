---
title: Matrix Chain Multiplication
summary: Optimal parenthesization of matrix products M₁ × ... × M_q in O(q³) time and O(q²) space using diagonal bottom-up DP and O(q) split-point traceback.
section: Stage 9: Manhattan Finish — Dynamic Programming
order: 25
lecture: Lec 39 • IITD Naveen Garg
complexity: DP Table: O(q³) time, O(q²) space; Traceback: O(q)
---

## Key points
- **Why Parenthesization Matters**: Matrix multiplication is associative, but the order of grouping changes the work massively. For `(100 × 1) × (1 × 100) × (100 × 1)`, `((X * Y) * Z)` does **20,000** multiplications, while `(X * (Y * Z))` does only **200**!
- **Brute Force is Exponential**: There are `O(4^q / q^1.5)` ways to parenthesize `q` matrices, taking `O(4^q / q^0.5)` time to check all of them.
- **DP State & Principle of Optimality**: State `(i, j)` = minimum cost to multiply `Mᵢ × ... × Mⱼ`. If the optimal last split is at `k` (`i ≤ k < j`), then both halves `Mᵢ..Mₖ` and `Mₖ₊₁..Mⱼ` must also be parenthesized optimally.
- **Diagonal Fill Order**: Because `c(i, i + s)` depends on shorter subchains, fill the table by **chain length** `s = 0, 1, 2, ..., q - 1` (diagonally).
- **Complexity**: `O(q²)` table cells × `O(q)` split choices each = `O(q³)` time and `O(q²)` space; `O(q)` traceback using `kay[i][j]`.

## Details



![Matrix Chain Multiplication Diagram](/diagrams/dsa/matrix-chain-multiplication.svg)
### 1. Problem Setup
Given `q` matrices `M₁, M₂, ..., M_q` where `Mᵢ` has dimensions `rᵢ × rᵢ₊₁` (stored in `r[1..q + 1]`):
- Multiplying an `m × n` matrix by an `n × p` matrix costs `mnp` scalar multiplications.
- Think of the problem in **reverse**: pick the **last** multiplication split `k` first, then solve the left and right subchains.

### 2. DP Recurrence
Let `c(i, j)` be the minimum scalar multiplications for `Mᵢ..Mⱼ` (`1 ≤ i ≤ j ≤ q`), and `kay(i, j)` be the best split index `k`:
- **Base Cases**:
  - `s = 0` (single matrix): `c(i, i) = 0`.
  - `s = 1` (two matrices): `c(i, i + 1) = rᵢ · rᵢ₊₁ · rᵢ₊₂`, `kay(i, i + 1) = i`.
- **General Case (`1 < s < q`)**:
  `c(i, i + s) = min over (i ≤ k < i + s) of [ c(i, k) + c(k + 1, i + s) + rᵢ · rₖ₊₁ · rᵢ₊ₛ₊₁ ]`
  Store the winning `k` in `kay(i, i + s)`.

### 3. Quick Worked Example (`q = 4`)
Dimensions: `M₁(10 × 1)`, `M₂(1 × 10)`, `M₃(10 × 1)`, `M₄(1 × 10)`, so `r = [10, 1, 10, 1, 10]`:
- `s = 0`: `c(1, 1) = c(2, 2) = c(3, 3) = c(4, 4) = 0`.
- `s = 1`: `c(1, 2) = 100 (k = 1)`, `c(2, 3) = 10 (k = 2)`, `c(3, 4) = 100 (k = 3)`.
- `s = 2`:
  - `c(1, 3) = min(0 + 10 + 10, 100 + 0 + 100) = 20 (k = 1)`.
  - `c(2, 4) = min(0 + 100 + 100, 10 + 0 + 10) = 20 (k = 3)`.
- `s = 3`:
  - `c(1, 4) = min(0 + 20 + 100, 100 + 100 + 1000, 20 + 0 + 100) = 120 (k = 1)`.

### 4. `O(q)` Traceback
Follow `kay(i, j)` recursively from `(1, 4)`:
- `kay(1, 4) = 1` → split into `M₁` and `M₂..M₄`.
- `kay(2, 4) = 3` → split `M₂..M₄` into `M₂..M₃` and `M₄`.
- `kay(2, 3) = 2` → split `M₂..M₃` into `M₂` and `M₃`.
Optimal parenthesization: `M₁ × ((M₂ × M₃) × M₄)` with cost **120**.

```java
// Bottom-Up Matrix Chain Multiplication — O(q^3)
// r[1..q+1] holds dimensions; c and kay are (q+1) x (q+1) tables
public static int matrixChainOrder(int[] r, int q, int[][] c, int[][] kay) {
    for (int i = 1; i <= q; i++) {
        c[i][i] = 0;
    }
    for (int s = 1; s < q; s++) {
        for (int i = 1; i <= q - s; i++) {
            int j = i + s;
            c[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++) {
                int cost = c[i][k] + c[k + 1][j] + r[i] * r[k + 1] * r[j + 1];
                if (cost < c[i][j]) {
                    c[i][j] = cost;
                    kay[i][j] = k;
                }
            }
        }
    }
    return c[1][q];
}
```

## Interview trap
A standard row-by-row loop fails here because computing `c[1][4]` needs `c[2][4]` (below it) and `c[1][3]` (left of it). You **must** loop by chain length `s = 1 .. q - 1` (diagonally). Also, plain recursion without memoization takes `Ω(2^q)` time, whereas memoized or bottom-up DP takes `O(q³)`.
