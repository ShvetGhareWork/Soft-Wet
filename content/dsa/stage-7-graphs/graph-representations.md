---
title: Graph Concepts & Representations
summary: Graph fundamentals (paths, connected components, spanning trees) and trade-offs between Adjacency Matrix, Linked Adjacency Lists, and Array Adjacency Lists.
section: Stage 7: Mackinac Island — Graph Theory & Traversals
order: 19
lecture: Lec 28 • IITD Naveen Garg
complexity: Adjacency Matrix: O(n²) space, O(n) degree/neighbors; Adjacency Lists: O(n + e) space
---

## Key points
- **Connected Graph & Components**: An undirected graph is **connected** if there is a path between every pair of vertices. A **connected component** is a maximal connected piece (you cannot add any more vertices/edges from the graph without breaking connectedness).
- **Trees & Spanning Trees**: A **tree** is a connected graph with no cycles (`n` vertices, `n - 1` edges). A **spanning tree** of a connected `n`-vertex graph keeps all `n` vertices connected using only `n - 1` edges.
- **Minimum Spanning Tree (MST)**: A spanning tree with the smallest possible total edge weight.
- **Adjacency Matrix**: An `n × n` grid (`O(n²)` space). Fast `O(1)` edge lookup, but `O(n)` to list a vertex's neighbors or find its degree.
- **Adjacency Lists**: An array of `n` lists (`O(n + e)` space) storing `2e` entries for undirected graphs and `e` entries for directed graphs. Fast `O(degree)` neighbor iteration.

## Details



![Graph Concepts & Representations Diagram](/diagrams/dsa/graph-representations.svg)
### 1. Core Graph Terms
- **Path**: A sequence of vertices joined by edges. In a weighted graph, path length = sum of its edge weights.
- **Cycle Removal**: Removing an edge from a cycle never disconnects the graph.
- **Spanning Tree**: Keep removing cycle edges until no cycles remain—you end up with `n - 1` edges connecting all `n` vertices.

### 2. Comparing Graph Representations
1. **Adjacency Matrix**:
   - `A(i, j) = 1` if edge `(i, j)` exists, else `0` (for weighted graphs, store weights in cost matrix `C(i, j)`).
   - Diagonal `A(i, i) = 0`.
   - Symmetric for undirected graphs (`A(i, j) = A(j, i)`), so you can store just the upper/lower triangle in `n(n - 1) / 2` bits instead of `n²`.
2. **Adjacency Lists (Linked or Array)**:
   - `aList[i]` stores all vertices adjacent from vertex `i` (plus edge weight if weighted).
   - **Undirected graph**: `2e` total list entries (every edge is stored at both endpoints).
   - **Directed graph (digraph)**: `e` total list entries.

| Metric / Operation | Adjacency Matrix | Adjacency Lists (Linked / Array) |
| :--- | :--- | :--- |
| Space | `Θ(n²)` bits (or `n(n - 1) / 2`) | `Θ(n + e)` (`2e` undirected, `e` directed) |
| Check `existsEdge(i, j)` | `O(1)` | `O(out-degree(i))` |
| Find `degree(i)` / Neighbors | `O(n)` | `O(degree(i))` (or `O(1)` if cached) |
| Best for | Dense graphs (`e ≈ n²`) | Sparse graphs (`e ≪ n²`) |

### 3. Abstract `Graph` ADT Design
Combining 3 representations (Adjacency Matrix, Linked Lists, Array Lists) × 4 graph types (Directed/Undirected × Weighted/Unweighted) gives 12 concrete classes under one `Graph` interface:

```java
package dataStructures;

import java.util.Iterator;

public abstract class Graph {
    public abstract int vertices();
    public abstract int edges();
    public abstract boolean existsEdge(int i, int j);
    public abstract void putEdge(Object theEdge);
    public abstract void removeEdge(int i, int j);
    public abstract int degree(int i);
    public abstract int inDegree(int i);
    public abstract int outDegree(int i);
    public abstract Iterator<Integer> iterator(int i); // iterator for neighbors of vertex i
}
```

## Interview trap
In an **undirected** graph stored as adjacency lists, every edge `(u, v)` is stored **twice** (once in `aList[u]` and once in `aList[v]`), so there are `2e` entries—not `e`. Also, if a graph is sparse (`e = O(n)`), using an Adjacency Matrix forces BFS/DFS to take `Θ(n²)` time instead of `Θ(n + e)`.
