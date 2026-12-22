---
title: Trees & Expression Trees
summary: Hierarchical tree terminology, structural bounds on binary trees, tree ADTs, unbounded branching, and infix/prefix/postfix expression trees.
section: "Stage 3: Rocky Mountains — Trees & Traversals"
order: 6
lecture: Lec 6 & 19 • IITD Naveen Garg
complexity: Time: O(n) expression evaluation | Space: O(n)
---

## Key points
- **Tree vs. Binary Tree**: A general **tree** is nonempty with unordered children (any degree); a **binary tree** can be empty, has `≤ 2` children per node, and distinguishes **left** vs. **right** child.
- **Structural Bounds**: For a binary tree with `n` nodes and height `h` (0-indexed), `log₂((n + 1) / 2) ≤ h ≤ n - 1`, and leaves `L ≤ I + 1 ≤ (n + 1) / 2`.
- **Unbounded Branching**: Represent general trees with any number of children in `O(n)` space using `Parent`, `LeftChild`, and `RightSibling` pointers.
- **Expression Forms**: **Infix** needs operator precedence, associativity rules, and parentheses; **Prefix** and **Postfix** need none of those and evaluate in `O(n)` time with a stack or expression tree.

## Details



![Trees & Expression Trees Diagram](/diagrams/dsa/trees-fundamentals.svg)
### Tree Terminology & Definitions
- **Root**: Top node (no parent).
- **Leaves (external nodes)**: Nodes with `0` children; **Internal nodes**: Nodes with `≥ 1` child.
- **Depth / Level**: Steps from the root (note: `lec6` starts root at level `0`, while `lec19` starts root at level `1`—always check which convention is used).
- **Degree**: A node's degree = its number of children; a tree's degree = max node degree.

### Binary Tree Bounds & Proofs
In a **complete binary tree** of height `h` (root at level `0`):
- Level `i` has `2ⁱ` nodes; total leaves `= 2ʰ`; internal nodes `= 2ʰ - 1 = leaves - 1`.
- Total nodes `n = 2^(h+1) - 1`, so `leaves = (n + 1) / 2` and `h = log₂(leaves)`.

**Theorem (`L ≤ I + 1`)**: In any nonempty binary tree, leaves `L ≤ 1 +` internal nodes `I`.
- *Proof by induction on internal nodes `k`*:
  1. **Base (`k = 0`)**: A single-node tree has `1` leaf and `0` internal nodes (`1 ≤ 1`).
  2. **Step (`k > 0`)**: The root is internal, splitting the remaining `k - 1` internal nodes into `k₁` (left) and `k - k₁ - 1` (right). By induction, total leaves `≤ (k₁ + 1) + (k - k₁ - 1 + 1) = k + 1`.
- Since `L + I = n` and `L ≤ I + 1`, we always have `1 ≤ L ≤ (n + 1) / 2`.

### Tree ADTs & Node Representations
- **Tree ADT**: `size()`, `isEmpty()`, `elements()`, `positions()`, `root()`, `parent(p)`, `children(p)`, `isRoot(p)`, `isInternal(p)`, `isExternal(p)`.
- **Binary Tree ADT**: Adds `leftChild(p)`, `rightChild(p)`, `sibling(p)`, `expandExternal(p)`, `removeAboveExternal(p)`.
- **Node Layouts**:
  - *Binary Tree Node*: `(key, left, right, parent)`.
  - *Unbounded Tree Node*: `(key, parent, leftChild, rightSibling)` — avoids allocating variable-length child arrays.

### Arithmetic Expression Trees & Postfix Evaluation
For `(a + b) * (c - d) / (e + f)`:
- **Infix**: `a + b` (requires precedence `* > +`, left-to-right tie-breakers, and parentheses).
- **Prefix**: `/ * + a b - c d + e f` (operator before operands).
- **Postfix**: `a b + c d - * e f + /` (operator after operands).

**Postfix Evaluation** (single left-to-right scan with a stack):
1. Push each operand onto the stack.
2. When you see an operator of degree `d`, pop `d` operands, compute the result, and push it back.

## Interview trap
Confusing **general trees** with **binary trees**: a node with one **left** child vs. one **right** child forms **two different binary trees** (order matters), whereas as general trees they are **identical**. Also, watch out for 0-indexed vs. 1-indexed height conventions (`2^(h+1) - 1` vs. `2ʰ - 1` nodes)!
