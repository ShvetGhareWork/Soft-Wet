---
title: Graph Traversals — BFS & DFS
summary: Breadth-First Search (FIFO queue) and Depth-First Search (recursion/stack) for reachability, path finding, connected components, and spanning tree construction in O(n + e) time.
section: Stage 7: Mackinac Island — Graph Theory & Traversals
order: 20
lecture: Lec 29 • IITD Naveen Garg
complexity: Adjacency Lists: O(n + e); Adjacency Matrix: O(n²)
---

## Key points
- **Reachability**: Both BFS and DFS visit every vertex reachable from the starting vertex `v`.
- **BFS (Breadth-First Search)**: Uses a **FIFO queue** to explore the graph layer by layer (closest vertices first). Each reachable vertex is queued and dequeued once.
- **DFS (Depth-First Search)**: Uses **recursion (or a stack)** to plunge as deep as possible along one branch before backtracking.
- **Time Complexity**: Both run in `O(n + e)` with adjacency lists and `O(n²)` with an adjacency matrix (or `O(m + e_c)` / `O(mn)` on a single component with `m` vertices and `e_c` edges).
- **Core Uses**: Finding paths, checking if a graph is connected, counting connected components, and building BFS/DFS spanning trees (`n - 1` tree edges).

## Details



![Graph Traversals — BFS & DFS Diagram](/diagrams/dsa/bfs-and-dfs.svg)
### 1. Breadth-First Search (BFS)
1. Mark start vertex `v` as visited and push it into queue `Q`.
2. While `Q` is not empty:
   - Pop vertex `w` from `Q`.
   - For each unvisited neighbor `u` of `w`: mark `u` as visited and push `u` into `Q`.

- **Why it's `O(n + e)` (Adj. Lists)**: Each of the `m` reachable vertices is queued once, and each vertex scans only its own neighbors (`O(m + ∑ deg) = O(m + e_c)`). With an adjacency matrix, scanning all `n` columns per vertex takes `O(mn)`.

### 2. Depth-First Search (DFS)
```java
import java.util.List;

public static void depthFirstSearch(int v, boolean[] reached, List<List<Integer>> adj) {
    reached[v] = true;
    for (int u : adj.get(v)) {
        if (!reached[u]) {
            depthFirstSearch(u, reached, adj);
        }
    }
}
```
DFS has the exact same asymptotic time complexity as BFS (`O(n + e)` with adjacency lists, `O(n²)` with an adjacency matrix).

### 3. Problems Solved by BFS & DFS

| Problem | How to Solve | Time (Adj. Lists) | Time (Adj. Matrix) |
| :--- | :--- | :--- | :--- |
| Path from `v` to `u` | Start at `v`; stop as soon as `u` is visited | `O(n + e)` | `O(n²)` |
| Is graph connected? | Start at any vertex; check if all `n` vertices are visited | `O(n + e)` | `O(n²)` |
| Connected components | Loop over all vertices; start a traversal from each unvisited one | `O(n + e)` | `O(n²)` |
| Spanning tree | Record the `n - 1` edges that discover a new unvisited vertex | `O(n + e)` | `O(n²)` |

*(Tip: Use **BFS** when you need the shortest path in terms of number of edges; use **DFS** for cycle detection, topological sort, or backtracking.)*

## Interview trap
Always mark a vertex as visited **when you push it into the BFS queue**, not when you pop it. If you mark on pop, multiple neighbors can push the same unvisited vertex into the queue before it gets popped, causing duplicate work and blowing up queue size.
