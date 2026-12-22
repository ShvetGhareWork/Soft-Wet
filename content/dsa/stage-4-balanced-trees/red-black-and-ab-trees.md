---
title: Red-Black Trees & (a,b) Trees
summary: Red-black invariants, isomorphism with (2,4) trees, O(log n) insertion/deletion with at most 1 rotation, and generalized (a,b) trees.
section: Stage 4: Devil's Palm — Balanced Search Trees & Tries
order: 11
lecture: Lec 14–15 • IITD Naveen Garg
complexity: Search/Insert/Delete: O(log n), at most 1 rotation per update
---

## Key points
- **3 Red-Black Rules**: (1) Root is black, (2) no two red nodes in a row (red node has only black children), and (3) every path to a `null` leaf has the same number of black nodes (**black height `h`**).
- **Height Bound**: `log₄(n + 1) ≤ h ≤ log₂(n + 1)`, so total tree height is at most `2h ≤ 2 log₂(n + 1)`.
- **(2,4) Tree Equivalence**: Merging each black node with its `0, 1,` or `2` red children turns any Red-Black tree into a (2,4) tree of height `h`.
- **At Most 1 Rotation**: Both insertion and deletion perform **at most 1** single or double rotation; any upward fix-up is purely recoloring in `O(log n)` time.
- **(a,b) Trees**: Generalizes (2,4) trees to `a..b` children per internal node (`b ≥ 2a - 1` so splits and merges never break size bounds).

## Details



![Red-Black Trees & (a,b) Trees Diagram](/diagrams/dsa/red-black-and-ab-trees.svg)
### The 3 Rules & Height Bound
Treat missing children as black `null` leaves. A **Red-Black Tree** is a BST colored red/black such that:
1. **Root**: The root is black.
2. **No Double Red**: A red node cannot have a red child.
3. **Same Black Depth**: Every root-to-`null` path has the exact same number of black nodes (`h`, the **black height**).

Why is total height `O(log n)`?
- Shortest possible tree (all black): `n ≥ 2ʰ - 1`.
- Tallest possible tree (alternating black/red): total height `≤ 2h`, so `n ≤ 2^(2h) - 1`.
- Therefore `log₄(n + 1) ≤ h ≤ log₂(n + 1)`, and total height is at most `2 log₂(n + 1)`.

### The (2,4) Tree Cheat Code
Red-Black trees are just binary encodings of **(2,4) trees**:
- **Red-Black → (2,4)**: Glue every black node together with its red children (`0, 1,` or `2` red children) into one multi-way node (`1, 2,` or `3` keys). Same black depth = all leaves at the same level!
- **(2,4) → Red-Black**: Make the middle key black and the extra `0, 1,` or `2` keys its red children.

### Insertion (At Most 1 Rotation)
Insert the new key as a **red** leaf (keeps black depth unchanged). If its parent `a` is black, you're done. If parent `a` is red (**double-red**), grandparent `b` must be black; check the uncle `c` (other child of `b`):
1. **Uncle `c` is black**: Rotate once (single or double) around `b` so the middle of `{b, a, new}` becomes the black root and the other two become red children. **Done — 1 rotation, stops immediately.**
2. **Uncle `c` is red**: Recolor `a` and `c` black, and `b` red (this is just splitting a 4-node in a (2,4) tree). If `b`'s parent is red, repeat upward. If the root turns red, color it black (black height `+1`).

### Deletion (At Most 1 Rotation)
Delete like a normal BST (removing a leaf or a node with 1 leaf child).
- If the removed node was **red**, no rules break — done!
- If a **black** node was removed, that subtree's black height drops by `1` (a "double-black" deficit). Look at parent `a` and sibling `b`:
  1. **`b` is red**: Rotate around `a` and recolor `a` red, `b` black. Now the deficit has a **black sibling**, reducing to Case 2 or 3 below.
  2. **`b` is black and has a red child**: Rotate (`1` single or double) and recolor to absorb the deficit. **Done — stops immediately.**
  3. **`b` is black and has NO red children**: Color `b` red.
     - If `a` was red, color `a` black and **stop**.
     - If `a` was black, the deficit moves **up** to `a` (pure recoloring, no rotation).

Because upward propagation only recolors nodes, deletion does **at most 1 rotation** total.

### Generalized (a,b) Trees
An **(a,b) tree** requires every internal node (except the root) to have between `a` and `b` children (`a - 1` to `b - 1` keys), with all leaves at the same depth (`log_b n ≤ h ≤ log_a n`).

For splits (splitting `b` keys into `⌊(b - 1) / 2⌋` and `⌈(b - 1) / 2⌉`) and merges (combining `a - 2`, `a - 1`, and `1` parent key into `2(a - 1)` keys) to stay within `[a - 1, b - 1]` keys, we need:

`b ≥ 2a - 1`

For `a = 2`, `b ≥ 3` (e.g., 2-3 trees and 2-4 trees).

## Interview trap
Both AVL and Red-Black trees have `O(log n)` height, but Red-Black trees need **at most 1 rotation** on both insert and delete (only recoloring travels up), whereas AVL deletion can do `Θ(log n)` rotations on the way back to the root. That is why `java.util.TreeMap` and C++ `std::map` use Red-Black trees.
