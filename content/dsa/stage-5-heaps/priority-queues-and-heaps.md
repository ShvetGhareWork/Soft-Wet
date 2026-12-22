---
title: Priority Queues, Binary Heaps & Leftist Trees
summary: Min/max priority queues, O(n) bottom-up heapify, LPT machine scheduling, and O(log n)-meldable height-biased leftist trees.
section: Stage 5: Mississippi River — Priority Queues & Heaps
order: 14
lecture: Lec 23–24 • IITD Naveen Garg
complexity: getMin/Max: O(1), put/remove/meld: O(log n), initialize: O(n)
---

## Key points
- **Priority Queue**: Supports `getMin`/`getMax` in `O(1)`, and `put` / `removeMin`/`removeMax` in `O(log n)`.
- **Binary Heap**: A **complete binary tree** stored in a 1-indexed array `H[1..n]` (height `⌈log₂(n + 1)⌉`), where every parent is `≤` (min-heap) or `≥` (max-heap) its children.
- **O(n) Bottom-Up Heapify**: Sifting down from `⌊n / 2⌋` down to `1` builds a heap in **`O(n)`** time, not `O(n log n)`.
- **LPT Scheduling**: Assigning longest jobs first to the earliest-free machine (via a min-PQ) runs in `O(n log(mn))` and guarantees finish time `≤ (4 / 3 - 1 / (3m)) × OPT`.
- **Leftist Trees**: Linked binary trees where `s(left) ≥ s(right)` (`s(x)` = shortest path to `null`), keeping the rightmost path `≤ log₂(n + 1)` and enabling **`O(log n)` `meld`**.

## Details



![Priority Queues, Binary Heaps & Leftist Trees Diagram](/diagrams/dsa/priority-queues-and-heaps.svg)
### Binary Heaps (Array Layout)
In a 1-indexed array `H[1..n]`:
- Parent of `i`: `⌊i / 2⌋`
- Left child: `2i`, Right child: `2i + 1`
- **`put(x)` (`O(log n)`)**: Place `x` at `H[n + 1]` and swap upward (**bubble up**) until heap order holds.
- **`removeMax()` (`O(log n)`)**: Save `H[1]`, move `H[n]` to `H[1]`, and swap downward (**sift down**) with the larger child until heap order holds.

### Why Bottom-Up Heapify Is `O(n)`
Start at the last non-leaf `i = ⌊n / 2⌋` and sift each node down to `1`:
- Half the nodes are leaves (`0` swaps).
- A quarter are 1 level above (`≤ 1` swap), an eighth do `≤ 2` swaps, and so on.
- Summing `∑(j = 1 to h - 1) 2^(j - 1) × (h - j + 1)` converges to **`O(n)`** total work.

### Applications: Heap Sort & LPT Scheduling
1. **Heap Sort (`O(n log n)`)**: Build a max-heap in `O(n)`, then call `removeMax` `n` times placing elements from right to left.
2. **LPT Machine Scheduling**: Minimizing finish time (makespan) of `n` jobs on `m` identical machines is **NP-hard**. The **Longest Processing Time (LPT)** heuristic:
   - Sort jobs largest-first (`O(n log n)`).
   - Keep `m` machine finish times (all `0`) in a **min-PQ**.
   - For each job, `removeMin` to get the earliest-free machine, add job duration, and `put` it back (`O(n log m)`).
   - Total time: `O(n log(mn))`. Guarantee: `LPT / OPT ≤ 4 / 3 - 1 / (3m)`.

### Height-Biased Leftist Trees (`O(log n)` Meld)
Array heaps take `O(n)` to merge two heaps. A **Leftist Tree** is a linked binary tree that merges (`meld`) two heaps in `O(log n)` time.

Define `s(x)` as the length of the **shortest** path from `x` to an external `null` node (`s(null) = 0`, `s(x) = 1 + min(s(x.left), s(x.right))`).

**Leftist Rule**: For every node `x`, `s(x.left) ≥ s(x.right)`.
- Because the right side is always the shorter side, the **rightmost path** is a shortest path of length `s(root)`.
- Levels `1 .. s(root)` are completely full (`n ≥ 2^(s(root)) - 1`), so `s(root) ≤ log₂(n + 1)` = **`O(log n)`**.

#### Leftist Tree Operations
- **`meld(A, B)` (`O(log n)`)**: Walk **only the rightmost paths** of `A` and `B`:
  1. Make `a` the tree with the smaller root (for a min-leftist tree).
  2. Recursively set `a.right = meld(a.right, b)`.
  3. If `s(a.left) < s(a.right)`, swap `a.left` and `a.right`.
  4. Update `a.s = s(a.right) + 1`.
- **`put(x)`**: `meld` the tree with a 1-node tree (`O(log n)`).
- **`removeMin()`**: Remove root and `meld(root.left, root.right)` (`O(log n)`).
- **`initialize(A)` (`O(n)`)**: Put `n` 1-node trees in a FIFO queue; repeatedly dequeue two trees, `meld` them, and enqueue the result.

```java
static class LeftistNode {
    int key, s;
    LeftistNode left, right;

    LeftistNode(int key) {
        this.key = key;
        this.s = 1;
    }
}

static int sVal(LeftistNode node) {
    return (node == null) ? 0 : node.s;
}

static LeftistNode meld(LeftistNode a, LeftistNode b) {
    if (a == null) return b;
    if (b == null) return a;
    if (a.key > b.key) {
        LeftistNode tmp = a;
        a = b;
        b = tmp;
    }
    a.right = meld(a.right, b);
    if (sVal(a.left) < sVal(a.right)) {
        LeftistNode tmp = a.left;
        a.left = a.right;
        a.right = tmp;
    }
    a.s = sVal(a.right) + 1;
    return a;
}
```

| Operation | Binary Heap | Leftist Tree |
| :--- | :--- | :--- |
| `getMin` / `getMax` | `O(1)` | `O(1)` |
| `put` / `remove` | `O(log n)` | `O(log n)` |
| `meld` | `O(n)` | **`O(log n)`** |
| `initialize` | `O(n)` | `O(n)` |

## Interview trap
A leftist tree can have a **left** chain of length `Θ(n)` and still run `put`, `removeMin`, and `meld` in `O(log n)` time! That's because `meld` **only** walks down the **rightmost** path, which `s(left) ≥ s(right)` guarantees is at most `log₂(n + 1)` nodes long.
