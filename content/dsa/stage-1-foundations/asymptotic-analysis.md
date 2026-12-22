---
title: Asymptotic Analysis & Correctness
summary: Foundations of algorithm analysis, asymptotic bounds (O, Ω, Θ, o, ω), loop invariants, and inductive correctness proofs.
section: "Stage 1: San Diego Beach — Foundations & Linear Structures"
order: 1
lecture: Lec 1 • IITD Naveen Garg
complexity: Time: O(n²) (Insertion Sort) / O(n) (Prefix Averages) | Space: O(1) auxiliary
---

## Key points
- **Algorithm vs. Program**: An **algorithm** is a step-by-step recipe (independent of any language); a **program** is its code in a specific language; a **data structure** organizes data so the algorithm runs fast.
- **Primitive Operations**: Instead of timing code on a specific computer, we count basic steps (assignment, comparison, arithmetic, array indexing) as a function of input size `n`.
- **Asymptotic Notation**: `O` = upper bound (`≤`), `Ω` = lower bound (`≥`), `Θ` = tight bound (`=`), `o` = strict upper bound (`<`), `ω` = strict lower bound (`>`).
- **Case Analysis**: **Worst-case** is our primary guarantee (never slower than this); **best-case** is rarely useful; **average-case** is harder to compute and often matches worst-case.
- **Correctness**: **Total correctness** = **partial correctness** (right answer if it finishes) + **termination** (it actually finishes). Proved using **loop invariants** and **mathematical induction**.

## Details



![Asymptotic Analysis & Correctness Diagram](/diagrams/dsa/asymptotic-analysis.svg)
### Measuring Running Time & Insertion Sort
Wall-clock timing (`System.currentTimeMillis()`) depends on your CPU, compiler, and test inputs. Counting primitive operations gives a hardware-independent formula in terms of input size `n`.

```java
public static void insertionSort(int[] a) {
    int n = a.length;
    for (int j = 1; j < n; j++) {
        int key = a[j];
        int i = j - 1;
        while (i >= 0 && a[i] > key) {
            a[i + 1] = a[i];
            i--;
        }
        a[i + 1] = key;
    }
}
```

Let `t_j` be how many times the `while` condition runs for element `j` (using 1-based step count `j = 2 ... n`):

`T(n) = n(c₁ + c₂ + c₃ + c₇) + ∑_{j=2..n} t_j(c₄ + c₅ + c₆) - (c₂ + c₃ + c₅ + c₆ + c₇)`

| Case | Input Order | `t_j` | Running Time |
| :--- | :--- | :--- | :--- |
| **Best Case** | Already sorted | `t_j = 1` | `Θ(n)` (linear) |
| **Worst Case** | Reverse sorted | `t_j = j` | `Θ(n²)` (quadratic) |
| **Average Case** | Random order | `t_j ≈ j / 2` | `Θ(n²)` (quadratic) |

### Asymptotic Notations
As `n → ∞`, we drop constant multipliers and lower-order terms to focus purely on growth rate:

| Notation | Meaning | Formal Rule (for all `n ≥ n₀`) | Analogy |
| :--- | :--- | :--- | :--- |
| **`O(g(n))`** | Upper bound | `∃ c > 0, n₀ ≥ 0 : f(n) ≤ c · g(n)` | `f ≤ g` |
| **`Ω(g(n))`** | Lower bound | `∃ c > 0, n₀ ≥ 0 : c · g(n) ≤ f(n)` | `f ≥ g` |
| **`Θ(g(n))`** | Tight bound | `f ∈ O(g)` and `f ∈ Ω(g)` (`c₁·g(n) ≤ f(n) ≤ c₂·g(n)`) | `f = g` |
| **`o(g(n))`** | Strict upper bound | `∀ c > 0, ∃ n₀ : f(n) ≤ c · g(n)` (`g` dominates `f`) | `f < g` |
| **`ω(g(n))`** | Strict lower bound | `∀ c > 0, ∃ n₀ : c · g(n) ≤ f(n)` (`f` dominates `g`) | `f > g` |

> **Common growth order**: `1 < log n < n < n log n < n² < n³ < 2ⁿ`.

### Prefix Averages: `O(n²)` vs `O(n)`
To compute `A[i] = (X[0] + ... + X[i]) / (i + 1)`:
- **Naive (`O(n²)`)**: Re-adds `X[0..i]` from scratch for every `i`.
- **Smart (`O(n)`)**: Keeps a running sum `s` and adds just `X[i]` at each step.

```java
public static double[] prefixAverages(double[] x) {
    int n = x.length;
    double[] a = new double[n];
    double s = 0.0;
    for (int i = 0; i < n; i++) {
        s += x[i];
        a[i] = s / (i + 1);
    }
    return a;
}
```

### Correctness, Loop Invariants & Induction
To prove a loop is correct, pick a **loop invariant** (a statement true before and after every iteration) and check 3 steps:
1. **Initialization**: True before the loop starts (at `j = 1`, `a[0..0]` has 1 element, so it is sorted).
2. **Maintenance**: If true before an iteration, it stays true after (shifting elements right and inserting `key` keeps `a[0..j]` sorted).
3. **Termination**: When the loop ends (`j = n`), the invariant gives the final goal (`a[0..n-1]` is sorted).

**Mathematical Induction** proves a statement `P(n)` for all `n ≥ n₀` in 2 steps:
1. **Base Case**: Prove `P(n₀)` directly.
2. **Inductive Step**: Assume `P(k)` holds for `n₀ ≤ k < n`, then prove `P(n)` (e.g., `∑_{i=0..n} i = n(n + 1) / 2`).

## Interview trap
Confusing **`O(n)`** with **`Θ(n)`** or forgetting constant factors: `50n log n` is technically `O(n⁵)`, but interviewers always want the **tightest** bound (`Θ(n log n)`). Also, an `O(n)` algorithm with a `10⁶` constant factor will still lose to `2n²` when `n` is small—asymptotics only win once `n` passes `n₀`.
