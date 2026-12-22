---
title: Minimum Spanning Trees
summary: Greedy MST construction via Kruskal's (edge sorting/min-heap + Union-Find), Prim's (vertex-growing like Dijkstra), and Sollin's (Borůvka's) component-merging algorithms.
section: Stage 8: Philadelphia — Shortest Paths & MST
order: 23
lecture: Lec 33 • IITD Naveen Garg
complexity: Prim's: O(n²) or O(e + n log n) Fib. heap; Kruskal's: O(n + e log e)
---

## Key points
- **Goal**: Given a connected, weighted, undirected graph (`n` vertices, `e` edges), pick `n - 1` edges that connect all vertices with the **minimum total weight**.
- **Uniqueness**: If all edge weights are distinct, the MST is **unique**.
- **3 Classic Greedy Algorithms**:
  - **Kruskal's**: Pick edges cheapest-first (via min-heap/sort); add an edge if it doesn't form a cycle (checked with Union-Find).
  - **Prim's**: Start at 1 vertex and grow a single tree by repeatedly adding the cheapest edge connecting the tree to an outside vertex.
  - **Sollin's (Borůvka's)**: Start with `n` single-vertex trees; in each round, every component picks its cheapest outgoing edge simultaneously (removing duplicates/cycles) until 1 tree remains.
- **Edge-Rejection Alternative**: Repeatedly drop the heaviest edge in any cycle (or scan edges heaviest-first and drop any edge that doesn't disconnect the graph).
- **Kruskal's Speed**: A min-heap of edges (`O(e)` build, `O(log e)` pop) + **FastUnionFind** (`O(n)` init, `≈ O(n + e)` total finds/unions) gives `O(n + e log e)`.

## Details



![Minimum Spanning Trees Diagram](/diagrams/dsa/minimum-spanning-trees.svg)
### 1. Kruskal's Algorithm & Union-Find
Each tree in our growing forest is a disjoint set. Adding edge `(u, v)` creates a cycle **if and only if** `find(u) == find(v)` (they are already in the same component).

```java
import java.util.*;

public class KruskalMST {
    public record Edge(int u, int v, int weight) implements Comparable<Edge> {
        @Override
        public int compareTo(Edge other) {
            return Integer.compare(this.weight, other.weight);
        }
    }

    public static List<Edge> kruskal(int n, List<Edge> edges) {
        List<Edge> mst = new ArrayList<>(n - 1);
        PriorityQueue<Edge> minHeap = new PriorityQueue<>(edges); // O(e) heapify
        FastUnionFind uf = new FastUnionFind(n);                  // O(n) init

        while (!minHeap.isEmpty() && mst.size() < n - 1) {
            Edge e = minHeap.poll();                              // O(log e)
            int s1 = uf.find(e.u());
            int s2 = uf.find(e.v());
            if (s1 != s2) {
                mst.add(e);
                uf.union(s1, s2);
            }
        }
        return mst.size() == n - 1 ? mst : Collections.emptyList(); // empty if disconnected
    }

    static class FastUnionFind {
        private final int[] parent;

        FastUnionFind(int n) {
            parent = new int[n];
            Arrays.fill(parent, -1); // negative value stores -size
        }

        int find(int x) {
            if (parent[x] < 0) return x;
            return parent[x] = find(parent[x]); // path compression
        }

        void union(int r1, int r2) {
            if (parent[r1] <= parent[r2]) { // r1 has larger or equal tree
                parent[r1] += parent[r2];
                parent[r2] = r1;
            } else {
                parent[r2] += parent[r1];
                parent[r1] = r2;
            }
        }
    }
}
```

### 2. Prim's & Sollin's Algorithms
- **Prim's**: Works almost identically to Dijkstra's algorithm—except instead of tracking total distance from `source`, each outside vertex tracks the **minimum weight of a single edge** connecting it to the current tree.
  - `O(n²)` with a linear array (best for dense graphs).
  - `O(e + n log n)` with a Fibonacci heap.
- **Sollin's**: In each phase, every component picks its cheapest outgoing edge. You must filter out **duplicate edges** (two components picking the same edge) and **cycles** (when ties in edge weights exist).

### 3. Complexity Comparison

| Algorithm | Data Structures | Time Complexity | When to Use |
| :--- | :--- | :--- | :--- |
| **Prim's** | Linear Array | `O(n²)` | Dense graphs (`e ≈ n²`) |
| **Prim's** | Fibonacci Heap | `O(e + n log n)` | Asymptotically fastest |
| **Kruskal's** | Min-Heap + FastUnionFind | `O(n + e log e)` | Sparse graphs or pre-sorted edges |

## Interview trap
In **Sollin's (Borůvka's)** algorithm, if two edges have **equal weights**, different components can pick edges in the same round that form a cycle—so you still need Union-Find (or duplicate/cycle checks) when merging. In **Kruskal's**, checking for cycles with DFS instead of Union-Find slows the algorithm down from `O(e log e)` to `O(ne)`.
