---
title: Binary Search Trees & Indexed BSTs
summary: Ordered dictionary operations, BST insertion/deletion, O(n log n) expected build time over random permutations, and rank-indexed BSTs.
section: Stage 4: Devil's Palm — Balanced Search Trees & Tries
order: 8
lecture: Lec 8–9, 26 • IITD Naveen Garg
complexity: Search/Insert/Delete: O(h) worst-case O(n), expected O(log n)
---

## Key points
- **Ordered Dictionary**: Supports `get`, `put`, `remove`, plus `min`, `max`, `predecessor`, `successor`, and `ascend` (sorted order).
- **BST Rule**: For every node `x`, all keys in `x.left` are `≤ x.key` and all keys in `x.right` are `≥ x.key`.
- **Deletion Has 3 Cases**: Leaf (just remove), 1 child (bypass node), or 2 children (copy the inorder successor/predecessor into `z`, then delete that successor/predecessor, which has at most 1 child).
- **Sorted vs. Random Input**: Inserting `n` keys in sorted order builds a straight line of height `n - 1` (`O(n²)` total). Inserting in random order builds a balanced-ish tree in `O(n log n)` expected time.
- **Indexed BST**: Storing `leftSize` (number of nodes in `x.left`) lets you look up or remove the `k`-th smallest element (`get(index)`, `remove(index)`) in `O(h)` time.

## Details



![Binary Search Trees & Indexed BSTs Diagram](/diagrams/dsa/binary-search-trees.svg)
### Ordered Dictionary & BST Rule
A **Binary Search Tree (BST)** stores `(key, value)` pairs so that at every node `v`:
- Everything in `v.left` is `≤ v.key`.
- Everything in `v.right` is `≥ v.key`.

Running an **Inorder Traversal** (left → node → right) visits every key in sorted order (`ascend()`) in `O(n)` time.

### Search, Minimum, and Successor
All three take `O(h)` time, where `h` is the tree height:
- **Search**: Start at `root`. Go left if `k < x.key`, right if `k > x.key`, stop when found or `null`.
- **Minimum**: Keep following `left` pointers until `x.left == null`.
- **Successor** (next larger key after `x`):
  1. **If `x.right != null`**: Return `treeMinimum(x.right)`.
  2. **If `x.right == null`**: Walk up `parent` pointers until you step up from a **left** child. That parent is the successor.

```java
static class Node {
    int key;
    Node left, right, parent;
    int leftSize;
    Object element;

    Node(int key) {
        this.key = key;
    }
}

static Node search(Node root, int k) {
    Node x = root;
    while (x != null && k != x.key) {
        if (k < x.key) {
            x = x.left;
        } else {
            x = x.right;
        }
    }
    return x;
}

static Node treeMinimum(Node x) {
    while (x.left != null) {
        x = x.left;
    }
    return x;
}

static Node treeSuccessor(Node x) {
    if (x.right != null) {
        return treeMinimum(x.right);
    }
    Node y = x.parent;
    while (y != null && x == y.right) {
        x = y;
        y = y.parent;
    }
    return y;
}
```

### Insertion and Deletion
- **Insertion**: Walk down from `root` comparing keys until you hit `null`, then attach the new node as a leaf (`O(h)`).
- **Deletion** of node `z` has 3 cases (`O(h)`):
  1. **0 children (leaf)**: Unlink `z` from its parent.
  2. **1 child**: Link `z.parent` directly to `z`'s only child.
  3. **2 children**: Find `z`'s inorder successor `y = treeSuccessor(z)` (the leftmost node in `z.right`). Since `y` has **no left child**, `y` falls into Case 1 or Case 2. Splice `y` out, then copy `y.key` and `y.element` into `z`.

```java
static class BST {
    Node root;
}

static Node treeDelete(BST tree, Node z) {
    Node y = (z.left == null || z.right == null) ? z : treeSuccessor(z);
    Node x = (y.left != null) ? y.left : y.right;

    if (x != null) {
        x.parent = y.parent;
    }
    if (y.parent == null) {
        tree.root = x;
    } else if (y == y.parent.left) {
        y.parent.left = x;
    } else {
        y.parent.right = x;
    }

    if (y != z) {
        z.key = y.key;
        z.element = y.element;
    }
    return y;
}
```

### Build Time: Sorted vs. Random Input
If you insert `n` items one by one and run inorder traversal (`treeSort`), total time equals the sum of all node depths:
- **Worst case (sorted input `1, 2, ..., n`)**: Every node goes to the right, giving height `n - 1` and `0 + 1 + ... + (n - 1) = O(n²)` time.
- **Best case (balanced tree)**: Height is `⌊log₂ n⌋`, and at least half the nodes are at depth `Ω(log n)`, giving `Ω(n log n)`.
- **Average case (random permutation)**: Just like QuickSort with a random pivot, any of the `n` keys is equally likely to be inserted first as the root. On average, the root splits the keys near the middle, keeping expected depth at `O(log n)` and expected total build time at `O(n log n)`.

### Indexed BST (Rank Queries & Linear Lists)
Augment each node `x` with `leftSize` = number of nodes in `x.left`. This equals `x`'s 0-based rank inside its own subtree:
- If `index == x.leftSize`: `x` is the target.
- If `index < x.leftSize`: recurse left with `index`.
- If `index > x.leftSize`: recurse right with `index - x.leftSize - 1` (skipping `x.left` and `x` itself).

```java
static Object getByIndex(Node x, int index) {
    if (x == null) {
        throw new IndexOutOfBoundsException("Index out of bounds");
    }
    if (index == x.leftSize) {
        return x.element;
    }
    if (index < x.leftSize) {
        return getByIndex(x.left, index);
    }
    return getByIndex(x.right, index - x.leftSize - 1);
}
```

Using `leftSize` (even without key ordering), a binary tree can act as a linear list supporting `get(index)`, `add(index, element)`, and `remove(index)` in `O(h)` time (`O(log n)` when balanced) by updating `leftSize` along the root-to-node path.

| Operation | Hash Table (Expected / Worst) | Unbalanced BST (Expected / Worst) | Balanced BST |
| :--- | :--- | :--- | :--- |
| `get(key)`, `put`, `remove` | `O(1)` / `O(n)` | `O(log n)` / `O(n)` | `O(log n)` |
| `ascend()` | `O(D + n log n)` | `O(n)` | `O(n)` |
| `get(index)`, `remove(index)` | `O(D + n log n)` | `O(n)` (with `leftSize`: `O(h)`) | `O(log n)` |

## Interview trap
When deleting a node `z` with two children, you don't need to worry about recursively deleting its successor `y` triggering another two-child deletion. Because `y` is the **leftmost** node in `z.right`, `y.left` is guaranteed to be `null` — so `y` always has at most one child.
