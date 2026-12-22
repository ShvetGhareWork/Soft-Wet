---
title: Stacks & Amortized Growth
summary: Stack ADT axioms, array-based implementation, the O(n) stock span problem, and tight vs. doubling growth strategies.
section: "Stage 1: San Diego Beach — Foundations & Linear Structures"
order: 2
lecture: Lec 2 • IITD Naveen Garg
complexity: Time: O(1) amortized push/pop | Space: O(n)
---

## Key points
- **Abstract Data Type (ADT)**: A contract that defines *what* operations do (inputs, outputs, errors) without tying you to *how* they are implemented.
- **LIFO (Last-In, First-Out)**: A **Stack** adds (`push`) and removes (`pop`) only at the top, obeying `Pop(Push(S, v)) = S` and `Top(Push(S, v)) = v`.
- **Array-Based Stack**: Uses an array `S[0..N-1]` and a `top` index `t` starting at `-1`; every operation runs in `O(1)` worst-case time.
- **Stock Span Problem**: Keeping a stack of day indices in decreasing price order finds the previous strictly higher price `h(i)`, cutting runtime from `O(n²)` to `O(n)`.
- **Growable Stack**: Growing by a fixed constant (`N + c`, **tight strategy**) costs `Θ(n²/c)` total for `n` pushes, while doubling (`2N`, **growth strategy**) costs `Θ(n)` total (`O(1)` amortized per push).

## Details



![Stacks & Amortized Growth Diagram](/diagrams/dsa/stacks.svg)
### Stack ADT & Java Interface
A Stack supports `push`, `pop`, `top`, `size`, and `isEmpty`. Separating the interface from the implementation keeps ADT errors (`StackEmptyException`) separate from array-specific limits (`StackFullException`).

```java
public interface Stack<E> {
    int size();
    boolean isEmpty();
    E top() throws StackEmptyException;
    void push(E element);
    E pop() throws StackEmptyException;
}
```

In an array-backed stack, `pop()` must set `S[t--] = null` before returning so the garbage collector can reclaim the popped object.

### Application: Stock Span Problem
The **span** `s_i` on day `i` is the number of consecutive days ending at day `i` where `P[j] ≤ P[i]`.
- Let `h(i)` be the closest earlier day (`< i`) with a strictly higher price `P[h(i)] > P[i]` (or `-1` if none exists).
- Then `s_i = i - h(i)`.

```java
import java.util.ArrayDeque;
import java.util.Deque;

public static int[] computeSpans(int[] prices) {
    int n = prices.length;
    int[] spans = new int[n];
    Deque<Integer> stack = new ArrayDeque<>();

    for (int i = 0; i < n; i++) {
        while (!stack.isEmpty() && prices[i] >= prices[stack.peek()]) {
            stack.pop();
        }
        int h = stack.isEmpty() ? -1 : stack.peek();
        spans[i] = i - h;
        stack.push(i);
    }
    return spans;
}
```

**Why is this `O(n)` and not `O(n²)`?** Every day index is pushed onto the stack **once** and popped **at most once** across the entire run (`≤ 2n` stack operations total).

### Growable Stack: Tight vs. Doubling Strategy
Suppose a normal push costs `1`, and a resize to capacity `f(N)` costs `f(N) + N + 1` (allocate `f(N)` + copy `N` items + insert `1`).

| Strategy | New Capacity `f(N)` | Resizes for `n` Pushes | Total Cost of `n` Pushes | Amortized Cost / Push |
| :--- | :--- | :--- | :--- | :--- |
| **Tight (Arithmetic)** | `N + c` | `n / c` | `2c · ∑_{i=1..n/c} i ≈ Θ(n² / c)` | `Θ(n / c)` |
| **Growth (Doubling)** | `2N` | `⌈log₂ n⌉` | `∑_{i=0..log₂ n} 2^(i+1) = 4n - 1 = Θ(n)` | `O(1)` |

### JVM Method Stack
Every Java thread has a **Method Stack**. Each method call pushes a frame (local variables, parameters, return address) and pops it on return—powering recursion and stack traces.

## Interview trap
In `ArrayStack.pop()`, decrementing `t` without setting `S[t] = null` leaves a **loitering reference** (memory leak) that blocks garbage collection. Also, in Stock Span, never mistake the inner `while` loop for `O(n²)`—count total pushes and pops across the whole loop (`2n` ops = `O(n)`).
