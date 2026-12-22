---
title: Tournament Trees (Winner & Loser Trees)
summary: Winner and loser trees for O(n) initialization, O(log n) winner replacement, k-way merging, and O(n log n) First-Fit bin packing.
section: Stage 5: Mississippi River — Priority Queues & Heaps
order: 15
lecture: Lec 25 • IITD Naveen Garg
complexity: Initialize: Θ(n), Get Winner: O(1), Replace & Replay: Θ(log n)
---

## Key points
- **Winner Tree**: A complete binary tree with `n` leaves (players) and `n - 1` internal nodes (matches). Each match node stores the **winner** of its two children; height is `⌈log₂ n⌉`.
- **Loser Tree**: Each match node stores the **loser** instead of the winner, and the overall winner sits in a separate top slot (`tree[0]`).
- **Why Loser Trees Are Faster**: When replaying after replacing the winner, a winner tree must look up each node's sibling; a loser tree compares directly against the loser stored in the parent (`Θ(log n)`).
- **`k`-Way Merging**: Keep the head of each of `k` sorted runs in a min winner/loser tree to extract the next global minimum in `O(log k)`.
- **First-Fit Bin Packing**: A **max tournament tree** over `n` bins (storing remaining capacity) finds the leftmost bin that fits in `O(log n)` per item (`O(n log n)` total).

## Details



![Tournament Trees (Winner & Loser Trees) Diagram](/diagrams/dsa/tournament-trees.svg)
### Winner Trees
A **Winner Tree** for `n` players is like a knockout bracket:
- `n` leaves hold the players; `n - 1` internal nodes hold match results (the **winner** of its two children).
- **`initialize`**: Play `n - 1` matches bottom-up → `Θ(n)`.
- **`getWinner`**: Read the root → `O(1)`.
- **`replaceWinnerAndReplay(newVal)`**: Update the winning leaf and replay only the `⌈log₂ n⌉` matches along its path to the root → `Θ(log n)`.
- **Tournament Sort**: Build in `O(n)`, then `n` times extract the winner and replace it with `∞` → `Θ(n log n)`.

### Loser Trees
In a winner tree, replaying a match requires reading the **sibling** node to find your opponent. A **Loser Tree** skips sibling lookups by storing the **loser** of each match in the internal node and keeping the overall champion in `tree[0]`:
- **`initialize`**: Play matches bottom-up, leave the loser in each node, and send the winner upward (`Θ(n)`).
- **`replay`**: Walk up from the replaced winner's leaf. At each parent node, compare the rising player with the loser stored there—the loser stays, and the winner keeps rising (`Θ(log n)`, 1 comparison per level).

```java
static class MinLoserTree {
    private final int k;
    private final int[] tree;   // tree[0] = overall winner index; tree[1..k-1] = match losers
    private final int[] leaves; // current value of each player 0..k-1

    MinLoserTree(int[] initialValues) {
        this.k = initialValues.length;
        this.leaves = initialValues.clone();
        this.tree = new int[k];
        initialize();
    }

    private void initialize() {
        java.util.Arrays.fill(tree, -1);
        for (int i = k - 1; i >= 0; i--) {
            adjust(i);
        }
    }

    int getWinnerIndex() {
        return tree[0];
    }

    void replaceWinner(int newValue) {
        int winner = tree[0];
        leaves[winner] = newValue;
        adjust(winner);
    }

    private void adjust(int player) {
        int parent = (player + k) / 2;
        while (parent > 0) {
            if (tree[parent] == -1) {
                tree[parent] = player;
                return;
            }
            if (leaves[player] > leaves[tree[parent]]) {
                int tmp = player;
                player = tree[parent];
                tree[parent] = tmp; // loser stays, winner advances
            }
            parent /= 2;
        }
        tree[0] = player;
    }
}
```

### Applications: `k`-Way Merging & Bin Packing
1. **`k`-Way Merging (External Merge Sort)**: Put the first item of each of `k` sorted runs into a `k`-leaf min loser tree. Pop `tree[0]`, replace it with the next item from that run, and replay in `O(log k)`.
2. **Bin Packing**: Pack `n` items into bins of capacity `c` using as few bins as possible (**NP-hard**):
   - **First Fit (FF)**: Put item in the **leftmost** bin where it fits.
   - **First Fit Decreasing (FFD)**: Sort items largest-first, then run First Fit.
   - **Best Fit (BF) / Best Fit Decreasing (BFD)**: Put item in the tightest-fitting bin.

| Heuristic | Worst-Case Bin Bound |
| :--- | :--- |
| First Fit / Best Fit | `≤ (17 / 10) × OPT + 2` |
| First Fit Decreasing / Best Fit Decreasing | `≤ (11 / 9) × OPT + 4` |

#### Fast First Fit in `O(n log n)`
Store the `n` bins' remaining capacities (initially `c`) as leaves of a **max tournament tree**:
1. To pack an item of weight `w`, start at the root: if `leftChild.maxCap ≥ w`, go **left** (guarantees the *leftmost* bin); otherwise go **right**.
2. Subtract `w` from that bin's capacity and replay upward in `O(log n)` time.
3. Across `n` items, total time is `O(n log n)`.

## Interview trap
Why use a **loser tree** instead of a **winner tree** for `k`-way merging? Both take `Θ(log k)` per replay, but a winner tree must fetch the *sibling* node at every level to find the opponent, whereas a loser tree already stores the opponent in the *parent* node itself—cutting memory lookups in half.
