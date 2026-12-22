---
title: Shortest Path Algorithms
summary: Single-source shortest paths in non-negative weighted digraphs via Dijkstra's greedy algorithm, with array, binary min-heap, and Fibonacci heap complexity trade-offs.
section: Stage 8: Philadelphia — Shortest Paths & MST
order: 22
lecture: Lec 32 • IITD Naveen Garg
complexity: Linear list: O(n²); Binary Min-Heap: O((n + e) log n); Fibonacci Heap: O(n log n + e)
---

## Key points
- **Problem Variants**: Single-source single-destination, single-source all-destinations, and all-pairs shortest paths in weighted directed graphs.
- **Why Naive Greedy Fails**: Always taking the cheapest outgoing edge from your current vertex can trap you on a bad path (e.g., `1 → 2 → 5 → ...` costing 12 instead of `1 → 3 → 6 → 7` costing 11).
- **Dijkstra's Algorithm**: Finds shortest paths from `source` to all vertices in **non-decreasing order of distance** (requires all edge weights `≥ 0`).
- **One-Edge Extension Property**: Every shortest path is just an already-finalized shortest path extended by one edge.
- **Data Structure Choice**: Use a **linear array** for dense graphs (`O(n²)`), a **binary min-heap** for sparse graphs (`O((n + e) log n)`), or a **Fibonacci heap** (`O(n log n + e)`).

## Details



![Shortest Path Algorithms Diagram](/diagrams/dsa/shortest-path-algorithms.svg)
### 1. How Dijkstra's Algorithm Works
Because all edge weights are `≥ 0`, extending a path can never make it shorter. So at each step, the unfinalized vertex with the smallest tentative distance `d[v]` **must** already have its true shortest path!

Maintain:
- `d[i]`: Best known distance from `source` to vertex `i` (using one-edge extensions of finalized vertices).
- `predecessor[i]`: The vertex right before `i` on that best path.
- `finalized[i]`: Whether `i`'s shortest path is locked in.

**Steps**:
1. Set `d[source] = 0` and all other `d[i] = ∞`.
2. Repeatedly pick the unfinalized vertex `v` with the smallest `d[v]`, and mark it finalized.
3. For each neighbor `u` of `v`: if `d[v] + weight(v, u) < d[u]`, update `d[u]` and set `predecessor[u] = v` (edge relaxation).

*(For **Single-Source Single-Destination**, just stop as soon as the destination vertex is popped and finalized.)*

```java
import java.util.*;

public class Dijkstra {
    public record Edge(int to, int weight) {}
    private record State(int vertex, int dist) {}

    public static int[] dijkstra(int n, List<List<Edge>> adj, int source, int[] predecessor) {
        int[] d = new int[n];
        Arrays.fill(d, Integer.MAX_VALUE);
        Arrays.fill(predecessor, -1);
        boolean[] finalized = new boolean[n];

        d[source] = 0;
        PriorityQueue<State> pq = new PriorityQueue<>(Comparator.comparingInt(State::dist));
        pq.offer(new State(source, 0));

        while (!pq.isEmpty()) {
            State curr = pq.poll();
            int v = curr.vertex();
            if (finalized[v]) continue;
            finalized[v] = true; // shortest path to v is now finalized

            for (Edge edge : adj.get(v)) {
                int u = edge.to();
                if (!finalized[u] && d[v] + edge.weight() < d[u]) {
                    d[u] = d[v] + edge.weight();
                    predecessor[u] = v;
                    pq.offer(new State(u, d[u]));
                }
            }
        }
        return d;
    }
}
```

### 2. Complexity by Data Structure

| Priority Queue + Graph | Pick Min `v` (`× n`) | Relax Edges (`× e`) | Total Time | Best For |
| :--- | :--- | :--- | :--- | :--- |
| **Linear Array + Adj. Matrix** | `O(n)` | `O(n)` per vertex | `O(n²)` | Dense graphs (`e = Θ(n²)`) |
| **Linear Array + Adj. Lists** | `O(n)` | `O(out-degree(v))` | `O(n² + e) = O(n²)` | Dense graphs |
| **Binary Min-Heap + Adj. Lists** | `O(log n)` | `O(log n)` per update | `O((n + e) log n)` | Sparse graphs (`e ≪ n² / log n`) |
| **Fibonacci Heap + Adj. Lists** | `O(log n)` amortized | `O(1)` amortized | `O(n log n + e)` | Asymptotic optimum |

## Interview trap
Dijkstra's algorithm **breaks on negative edge weights**. A negative edge can make a longer path cheaper later, violating the rule that `d[v]` is final when `v` is popped. Also, on dense graphs (`e ≈ n²`), a binary min-heap runs in `O(n² log n)`, which is **slower** than a plain `O(n²)` array scan!
