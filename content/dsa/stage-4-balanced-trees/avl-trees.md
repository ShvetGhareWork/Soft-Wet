---
title: AVL Trees & Height-Balanced BSTs
summary: Height-balance invariant, Fibonacci/golden-ratio height bound, structural properties, and single/double rotations for insertion and deletion.
section: Stage 4: Devil's Palm — Balanced Search Trees & Tries
order: 9
lecture: Lec 11–12, 27 • IITD Naveen Garg
complexity: Search/Insert/Delete: O(log n)
---

## Key points
- **AVL Rule**: At every node `x`, the heights of `x.left` and `x.right` differ by at most `1` (`balance factor ∈ {-1, 0, 1}`).
- **Guaranteed `O(log n)` Height**: Minimum nodes `n(h) = 1 + n(h - 1) + n(h - 2)` grows like Fibonacci numbers, forcing `h ≤ log_φ(n) ≈ 1.44 log₂(n + 2) < 2 log₂ n`.
- **Full Top Half**: If the closest leaf to the root is at level `k`, the tree is completely full down to level `k - 1` and `h ≤ 2k - 1`.
- **Insert = At Most 1 Fix**: Insertion needs **at most 1** single or double rotation (LL, RR, LR, RL) because the rotation restores the subtree's old height.
- **Delete = Up to `O(log n)` Fixes**: Deletion can shrink a rotated subtree's height by `1`, so you must keep checking and rotating up to the root.

## Details



![AVL Trees & Height-Balanced BSTs Diagram](/diagrams/dsa/avl-trees.svg)
### The AVL Rule & Why Height Is `O(log n)`
An **AVL Tree** is a BST where every node `x` maintains:

`bf(x) = ht(x.left) - ht(x.right) ∈ {-1, 0, 1}`

To see why height `h` stays logarithmic, ask: *what is the fewest nodes `n(h)` an AVL tree of height `h` can have?*
- Base cases: `n(1) = 1`, `n(2) = 2`.
- To make height `h` as sparse as possible, give the root one subtree of height `h - 1` and one of height `h - 2`:

`n(h) = 1 + n(h - 1) + n(h - 2)`

This is the Fibonacci recurrence:
1. **Quick bound**: Since `n(h - 1) ≥ n(h - 2)`, `n(h) > 2 × n(h - 2)`, so `n` at least doubles every `2` levels → `h < 2 log₂ n`.
2. **Tight bound**: Fibonacci numbers grow like `φʰ` where `φ = (1 + √5) / 2 ≈ 1.618`, giving:

`h ≤ log_φ(n) ≤ 1.44 log₂(n + 2)`

### Shape of an AVL Tree (Structural Theorem)
Let `k` be the level of the **closest** leaf to the root in an AVL tree of height `h`:
- Every node above level `k - 1` must have **2 children** (if a node at level `k - 2` had only 1 child, that child would be at level `k - 1` and couldn't be a leaf, giving its subtree height `≥ 2` and breaking balance).
- So levels `1` through `k - 1` are completely full (`≥ 2^(k - 1)` nodes), and `h ≤ 2k - 1`:

`2^((h - 1) / 2) ≤ n ≤ 2ʰ`

In short: the top half of an AVL tree is always packed full, and it only thins out in the bottom half.

### Insertion & Rotations (At Most 1 Fix)
1. Insert the new node `v` like a normal BST.
2. Walk up from `v` to the first unbalanced node `z` (`|bf(z)| == 2`). Let `y` be `z`'s child on the path from `v`, and `x` be `y`'s child on the path from `v`.
3. Fix `z` using one of 4 cases:
   - **LL (left-left)**: `y = z.left`, `x = y.left` → `rotateRight(z)`.
   - **RR (right-right)**: `y = z.right`, `x = y.right` → `rotateLeft(z)`.
   - **LR (left-right)**: `y = z.left`, `x = y.right` → `rotateLeft(y)`, then `rotateRight(z)`.
   - **RL (right-left)**: `y = z.right`, `x = y.left` → `rotateRight(y)`, then `rotateLeft(z)`.

Because the rotation brings `z`'s subtree height back down to its **exact pre-insertion height**, no ancestor above `z` can be unbalanced. You can stop immediately after **1 single or double rotation**.

```java
static class AVLNode {
    int key, height;
    AVLNode left, right;

    AVLNode(int key) {
        this.key = key;
        this.height = 1;
    }
}

static int height(AVLNode n) {
    return (n == null) ? 0 : n.height;
}

static void updateHeight(AVLNode n) {
    n.height = 1 + Math.max(height(n.left), height(n.right));
}

static AVLNode rotateRight(AVLNode z) {
    AVLNode y = z.left;
    AVLNode t3 = y.right;
    y.right = z;
    z.left = t3;
    updateHeight(z);
    updateHeight(y);
    return y;
}

static AVLNode rotateLeft(AVLNode z) {
    AVLNode y = z.right;
    AVLNode t2 = y.left;
    y.left = z;
    z.right = t2;
    updateHeight(z);
    updateHeight(y);
    return y;
}
```

### Deletion & Upward Propagation
In an AVL tree, if a node has only 1 child, that child must be a leaf. So BST deletion always removes a leaf (or swaps with a leaf/parent-of-leaf).
1. Walk up from the deleted node to the first unbalanced node `z`.
2. Pick `y` = the **taller** child of `z`, and `x` = the **taller** child of `y` (break ties in favor of a single rotation).
3. Perform the matching single or double rotation.
4. **Keep walking up to the root!** Unlike insertion, rotating after a deletion can reduce the subtree's height by `1`, which can unbalance `z`'s parent, grandparent, and so on (`O(log n)` rotations in the worst case).

| Operation | Time Complexity | Rotations (Worst Case) |
| :--- | :--- | :--- |
| `Search` (`get`) | `O(log n)` | `0` |
| `Insert` (`put`) | `O(log n)` | `O(1)` (at most `1` single or double rotation) |
| `Delete` (`remove`) | `O(log n)` | `O(log n)` |

## Interview trap
A classic mistake is assuming AVL deletion stops after 1 rotation just like insertion. Insertion always restores the subtree's **original** height, protecting all ancestors. Deletion can **shrink** the rotated subtree's height by `1`, so you must continue checking and rotating all the way up to the root.
