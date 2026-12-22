---
title: Algorithm Design Methods & Greedy Strategy
summary: Optimization problems, feasible vs. optimal solutions, and the Greedy Method applied to LPT Machine Scheduling, Container Loading, and 0/1 vs. Fractional Knapsack heuristics.
section: Stage 7: Mackinac Island — Graph Theory & Traversals
order: 21
lecture: Lec 30 • IITD Naveen Garg
complexity: Container Loading: O(m log m); 0/1 Knapsack k-Heuristic: O(n^(k+1)) with 1/(k+1) error bound
---

## Key points
- **Algorithm Design Paradigms**: Core methods include **Greedy**, **Divide & Conquer**, **Dynamic Programming**, **Backtracking**, and **Branch & Bound** (alongside heuristics like LP/IP, Simulated Annealing, Genetic Algorithms, and Tabu Search).
- **Optimization Basics**: Every optimization problem has an **objective** (minimize or maximize) and **constraints**. Any valid answer is **feasible**; the best feasible answer is **optimal**.
- **Greedy Method**: Builds a solution step by step, always picking the best-looking local choice right now and **never changing it later**.
- **Where Greedy Works vs. Fails**:
  - **Container Loading (1 ship)**: Lightest-first is **always optimal**.
  - **LPT Machine Scheduling**: NP-hard; Longest Processing Time first is a great approximation (`LPT / OPT ≤ 4/3 - 1/(3m)`).
  - **0/1 Knapsack**: NP-hard; greedy by weight, profit, or value/weight ratio (`p / w`) all fail (though `p / w` **is** optimal for **Fractional Knapsack**).
- **0/1 Knapsack `k`-Subset Heuristic**: Try every valid subset of `≤ k` items and fill the remaining space greedily by `p / w`. Runs in `O(n^(k + 1))` time (`k > 0`) with relative error `≤ 1 / (k + 1)`.

## Details



![Algorithm Design Methods & Greedy Strategy Diagram](/diagrams/dsa/directed-graphs-and-ada.svg)
### 1. Optimization Problems & Greedy Decisions
Examples of optimization problems:
- **Machine Scheduling**: Minimize total finish time; each job runs non-stop on one machine, one job per machine at a time.
- **Bin Packing**: Minimize number of bins used without exceeding bin capacity.
- **Minimum Spanning Tree**: Minimize total edge weight using `n - 1` tree edges.

In a **Greedy** algorithm, you sort or scan choices in some order and commit to each decision permanently. Because you never backtrack, it's fast—but only optimal when local choices never block a better global answer.

### 2. LPT Machine Scheduling
- **LPT Rule**: Sort jobs from **longest to shortest** processing time, and assign each job to whichever machine finishes earliest.
- **Guarantee**: Optimal scheduling is **NP-hard**, so LPT isn't always exact, but it is guaranteed to stay within:
  `(LPT Finish Time) / (Optimal Finish Time) ≤ 4/3 - 1/(3m)`
  (where `m` is the number of machines).

### 3. Container Loading
- **1 Ship (Capacity `c`, `m` containers of weights `wᵢ > 0`)**: Maximize the *number* of containers loaded.
  - **Greedy Solution**: Load containers from **lightest to heaviest** until the next one doesn't fit. Always optimal (provable by induction).
- **2 Ships (each capacity `c`)**: Equivalent to 2-bin packing / 2-machine scheduling—**NP-hard**.

### 4. 0/1 Knapsack vs. Fractional Knapsack
Maximize `∑(i = 1 to n) pᵢxᵢ` subject to `∑(i = 1 to n) wᵢxᵢ ≤ c` and `xᵢ ∈ {0, 1}` (`pᵢ, wᵢ > 0`).

| Greedy Rule | Counterexample (`c = 7`) | Greedy Choice & Profit | Optimal Choice & Profit |
| :--- | :--- | :--- | :--- |
| Lightest first (`wᵢ`) | `w = [3, 6]`, `p = [2, 10]` | Item 1 → `2` | Item 2 → `10` |
| Highest profit (`pᵢ`) | `w = [7, 3, 2]`, `p = [10, 8, 6]` | Item 1 → `10` | Items 2, 3 → `14` |
| Best density (`pᵢ / wᵢ`) | `w = [1, 7]`, `p = [10, 20]` | Item 1 → `10` | Item 2 → `20` |

- **Fractional Knapsack**: If you are allowed to take fractions of items, sorting by decreasing density `pᵢ / wᵢ` and taking a fraction of the last item that fits **is optimal** (e.g., Item 1 + `6/7` of Item 2 = `10 + 120/7 = 27.14`).

### 5. `k`-Subset Greedy Heuristic for 0/1 Knapsack
1. Sort items by decreasing profit density `pᵢ / wᵢ`.
2. Try every subset of `≤ k` items that fits in capacity `c` (`O(n^k)` subsets).
3. Fill any leftover capacity greedily using `pᵢ / wᵢ` (`O(n)` per subset).
4. Return the best total profit found.

- **Time**: `O(n^(k + 1))` for `k > 0`.
- **Error Bound**: `(optimal - greedy) / optimal ≤ 1 / (k + 1)`.

## Interview trap
Don't confuse **0/1 Knapsack** with **Fractional Knapsack**! Sorting by value-to-weight ratio (`pᵢ / wᵢ`) only solves Fractional Knapsack. In 0/1 Knapsack, a tiny high-ratio item can waste just enough space to block a huge, valuable item (like `c = 7`, `w = [1, 7]`, `p = [10, 20]`). For exact 0/1 Knapsack, use Dynamic Programming.
