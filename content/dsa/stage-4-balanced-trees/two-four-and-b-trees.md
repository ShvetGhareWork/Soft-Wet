---
title: (2,4) Trees & Disk-Based B-Trees
summary: Multi-way search trees, (2,4) split/transfer/merge operations, and disk-optimized B-trees with O(h) I/O complexity.
section: Stage 4: Devil's Palm — Balanced Search Trees & Tries
order: 10
lecture: Lec 13, 16 • IITD Naveen Garg
complexity: Search/Insert/Delete: O(log n) in-memory; O(log_t n) disk I/Os
---

## Key points
- **Multi-Way Search Tree**: A node with `d` children stores `d - 1` sorted keys that split the key ranges of its subtrees.
- **(2,4) Tree**: Every internal node has `2, 3,` or `4` children (`1` to `3` keys) and all leaves are at the same depth → height is `log₄ n ≤ h ≤ log₂ n`.
- **Why B-Trees Exist**: Disk seeks are slow (`5–10 ms`), so B-trees pack `1000+` keys into one node (matching a `2–16 KB` disk page). With `t ≈ 500`, a height-`2` B-tree holds `> 10⁹` keys.
- **B-Tree Degree `t ≥ 2`**: Every non-root node holds `t - 1` to `2t - 1` keys (`t` to `2t` children).
- **Single-Pass Updates**: Splitting full `2t - 1` nodes **on the way down** during insertion, and ensuring `≥ t` keys **on the way down** during deletion, avoids backtracking and keeps disk I/Os at `O(h)`.

## Details



![(2,4) Trees & Disk-Based B-Trees Diagram](/diagrams/dsa/two-four-and-b-trees.svg)
### (2,4) Trees (2-3-4 Trees)
A **(2,4) Tree** is a multi-way search tree with two rules:
1. **Size**: Every internal node has `2, 3,` or `4` children (`1, 2,` or `3` keys).
2. **Depth**: Every leaf sits at the exact same depth `h`, so `log₄ n ≤ h ≤ log₂ n = O(log n)`.

#### (2,4) Operations — `O(log n)`
- **Insert**: Add the key to the target leaf. If it now has `4` keys (overflow), **split** it into two nodes and push the middle key up to the parent. If the root splits, a new root is created and height grows by `1`.
- **Delete**: If the key is in an internal node, swap it with its leaf predecessor. If removing from a leaf leaves `0` keys (underflow):
  - **Borrow (Transfer)**: If an adjacent sibling has `≥ 2` keys, rotate one key through the parent.
  - **Merge**: If siblings only have `1` key, merge with a sibling and pull the separating key down from the parent (which may cascade upward).

### Disk-Based B-Trees
When data is too big for RAM, nodes live on disk and pointers are file offsets. Reading a disk page takes `5–10 ms`, so we want **few disk reads (`O(h)`)**, not fewer CPU comparisons. By sizing each node to one disk page (`t ≥ 2`), height drops dramatically:

`n ≥ 2tʰ - 1  ⇒  h ≤ log_t((n + 1) / 2)`

#### B-Tree Rules (Minimum Degree `t ≥ 2`)
1. Each node `x` has `x.n` sorted keys and (if not a leaf) `x.n + 1` child pointers.
2. Every leaf has the same depth `h`.
3. Every non-root node has at least `t - 1` keys (`≥ t` children); a non-empty root has at least `1` key.
4. Every node has at most `2t - 1` keys (`≤ 2t` children).

### Single-Pass B-Tree Search & Insertion
- **Search**: Scan keys in node `x` in RAM, follow one child pointer (`O(h)` disk reads, `O(th)` CPU).
- **Insert**: To avoid backtracking up the tree if a child overflows, **split any full node (`2t - 1` keys) as soon as you see it on the way down**:
  1. If `root` is full (`2t - 1` keys), create a new empty root `s`, attach `root` as `s.children[0]`, and split it.
  2. Walk down with `insertNonFull(x, k)`: if `x` is a leaf, insert `k` directly. Otherwise, pick child `x.children[i]`; if that child is full, call `splitChild(x, i)` (pushing its median key into `x`), then descend into the right half or left half.

```java
static class BTreeNode {
    int n;
    boolean leaf;
    int[] keys;
    BTreeNode[] children;

    BTreeNode(int t, boolean leaf) {
        this.leaf = leaf;
        this.keys = new int[2 * t - 1];
        this.children = new BTreeNode[2 * t];
    }
}

static class BTree {
    BTreeNode root;
    int t; // minimum degree

    BTree(int t) {
        this.t = t;
        this.root = new BTreeNode(t, true);
    }

    void insert(int k) {
        BTreeNode r = root;
        if (r.n == 2 * t - 1) {
            BTreeNode s = new BTreeNode(t, false);
            root = s;
            s.children[0] = r;
            splitChild(s, 0);
            insertNonFull(s, k);
        } else {
            insertNonFull(r, k);
        }
    }

    void splitChild(BTreeNode x, int i) {
        BTreeNode y = x.children[i];
        BTreeNode z = new BTreeNode(t, y.leaf);
        z.n = t - 1;
        for (int j = 0; j < t - 1; j++) {
            z.keys[j] = y.keys[j + t];
        }
        if (!y.leaf) {
            for (int j = 0; j < t; j++) {
                z.children[j] = y.children[j + t];
            }
        }
        y.n = t - 1;
        for (int j = x.n; j >= i + 1; j--) {
            x.children[j + 1] = x.children[j];
        }
        x.children[i + 1] = z;
        for (int j = x.n - 1; j >= i; j--) {
            x.keys[j + 1] = x.keys[j];
        }
        x.keys[i] = y.keys[t - 1];
        x.n++;
        // diskWrite(y); diskWrite(z); diskWrite(x);
    }

    void insertNonFull(BTreeNode x, int k) {
        int i = x.n - 1;
        if (x.leaf) {
            while (i >= 0 && k < x.keys[i]) {
                x.keys[i + 1] = x.keys[i];
                i--;
            }
            x.keys[i + 1] = k;
            x.n++;
            // diskWrite(x);
        } else {
            while (i >= 0 && k < x.keys[i]) {
                i--;
            }
            i++;
            // diskRead(x.children[i]);
            if (x.children[i].n == 2 * t - 1) {
                splitChild(x, i);
                if (k > x.keys[i]) {
                    i++;
                }
            }
            insertNonFull(x.children[i], k);
        }
    }
}
```

### Single-Pass B-Tree Deletion
Before stepping down into any child `c`, make sure `c` has **at least `t` keys** so deleting from it never causes an underflow:
1. **`k` is in leaf `x`**: Remove `k` directly.
2. **`k` is in internal node `x`**:
   - If left child `y` has `≥ t` keys → replace `k` with predecessor `k'` from `y`, and delete `k'` in `y`.
   - Else if right child `z` has `≥ t` keys → replace `k` with successor `k'` from `z`, and delete `k'` in `z`.
   - Else (both have `t - 1` keys) → merge `y`, `k`, and `z` into `y`, then delete `k` from `y`.
3. **`k` is not in `x` (descending to `c = x.children[i]`)**: If `c` has only `t - 1` keys:
   - **Borrow**: If an adjacent sibling has `≥ t` keys, pull a key from `x` down into `c` and push a key from the sibling up into `x`.
   - **Merge**: If both siblings have `t - 1` keys, merge `c` with a sibling and pull the separating key from `x` down as the median. (If `root` becomes empty, the merged node becomes the new `root` and height shrinks by `1`.)

| Operation | Disk I/Os | CPU Time |
| :--- | :--- | :--- |
| `bTreeSearch` | `O(h) = O(log_t n)` | `O(th) = O(t log_t n)` |
| `splitChild` | `O(1)` (`3` writes) | `Θ(t)` |
| `bTreeInsert` | `O(h) = O(log_t n)` | `O(th) = O(t log_t n)` |
| `bTreeDelete` | `O(h) = O(log_t n)` | `O(th) = O(t log_t n)` |

## Interview trap
Why does a B-tree split full nodes (`2t - 1` keys) **on the way down** instead of waiting for a leaf to overflow? If a leaf split on the way up and its parent was also full, you would have to backtrack and rewrite ancestor disk pages. Splitting proactively guarantees the parent always has space, keeping insertion strictly single-pass with `O(1)` pages pinned in RAM.
