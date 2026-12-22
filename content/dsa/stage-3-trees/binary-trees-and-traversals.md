---
title: Binary Trees & Traversals
summary: Full/complete binary tree array indexing, linked representation, Preorder/Inorder/Postorder/Level-order/Euler-tour traversals, and unique tree reconstruction.
section: "Stage 3: Rocky Mountains — Trees & Traversals"
order: 7
lecture: Lec 7, 20 & 21 • IITD Naveen Garg
complexity: Time: O(n) traversals | Space: O(h) recursion / O(n) array or linked
---

## Key points
- **Full vs. Complete Binary Tree**: A **full** binary tree of height `h` (1-indexed) has `2ʰ - 1` nodes; a **complete** binary tree of `n` nodes fills positions `1 ... n` level-by-level with no gaps.
- **Array Representation**: Storing node `i` at `tree[i]` gives `O(1)` math navigation (`parent = i / 2`, `left = 2i`, `right = 2i + 1`), but a skewed tree wastes up to `O(2ⁿ)` space.
- **Four Core Traversals**: **Preorder** (node first → prefix), **Inorder** (left-node-right → infix), **Postorder** (children first → postfix / evaluation / `du`), and **Level-order** (BFS with a queue).
- **Euler Tour**: Walks around the tree visiting each node 3 times (left, below, right), unifying Preorder, Inorder, Postorder, and parenthesized printing via the **Template Method** pattern.
- **Unique Reconstruction**: **Inorder + (Preorder, Postorder, or Level-order)** uniquely builds a tree (assuming distinct keys); **Preorder + Postorder** is ambiguous unless every internal node has `≥ 2` children.

## Details



![Binary Trees & Traversals Diagram](/diagrams/dsa/binary-trees-and-traversals.svg)
### Array vs. Linked Representation
Using 1-indexed level-order numbering (`i = 1` is root):
- **Parent of `i`**: `⌊i / 2⌋` (`i > 1`)
- **Left child of `i`**: `2i` (exists if `2i ≤ n`)
- **Right child of `i`**: `2i + 1` (exists if `2i + 1 ≤ n`)

| Representation | Space (`n` nodes) | Parent / Child Lookup | Best Use Case |
| :--- | :--- | :--- | :--- |
| **Array (`tree[1..]`)** | `Θ(n)` if complete; `Θ(2ⁿ)` if skewed | `O(1)` index math | Complete / near-complete trees (e.g., Heaps) |
| **Linked (`BinaryTreeNode`)** | `Θ(n)` always | `O(1)` pointer follow | Arbitrary or skewed trees |

### Traversal Algorithms
- **Preorder**: `visit(t)` → `left` → `right` (produces **Prefix** expression).
- **Inorder**: `left` → `visit(t)` → `right` (produces **Infix** without parentheses).
- **Postorder**: `left` → `right` → `visit(t)` (produces **Postfix**; great for expression evaluation and directory sizes).

```java
public static void postOrder(BinaryTreeNode t) {
    if (t != null) {
        postOrder(t.leftChild);
        postOrder(t.rightChild);
        visit(t);
    }
}
```

**Level-Order Traversal** visits nodes level-by-level using a FIFO queue:
```java
import java.util.ArrayDeque;
import java.util.Queue;

public static void levelOrder(BinaryTreeNode root) {
    if (root == null) {
        return;
    }
    Queue<BinaryTreeNode> queue = new ArrayDeque<>();
    queue.offer(root);

    while (!queue.isEmpty()) {
        BinaryTreeNode t = queue.poll();
        visit(t);
        if (t.leftChild != null) {
            queue.offer(t.leftChild);
        }
        if (t.rightChild != null) {
            queue.offer(t.rightChild);
        }
    }
}
```

**Euler Tour & Template Method**: Imagine walking around the outside of the tree. You pass each internal node 3 times:
- **Left** (Preorder) — e.g., print `"("`
- **Below** (Inorder) — e.g., print operator
- **Right** (Postorder) — e.g., print `")"`

### Tree Reconstruction from Traversals
One traversal is never enough for `> 1` nodes. Given two traversals (with distinct keys):
- **Inorder + Preorder** (or **Postorder**, or **Level-order**): **Uniquely** rebuilds the tree. Pick the root from Preorder/Level-order (first) or Postorder (last), then split Inorder into left and right subtrees recursively.
- **Preorder + Postorder**: **Ambiguous** in general (e.g., `Preorder: a b` and `Postorder: b a` can have `b` as either the left or right child of `a`).
- **Exception**: If **every internal node has 2 children** (proper/full binary tree), **Preorder + Postorder** *does* uniquely determine the tree.

## Interview trap
Saying "Preorder + Postorder uniquely determines a binary tree" is a classic trap—any single-child node creates ambiguity between left and right child. You only get a unique tree if **Inorder** is one of the two traversals, or if every internal node is guaranteed to have **2 children**.
