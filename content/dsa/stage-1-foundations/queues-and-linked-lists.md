---
title: Queues, Deques & Linked Lists
summary: FIFO Queue ADT, circular array wrap-around, singly/doubly linked lists with sentinels, Deques, Adaptor pattern, and Sequences.
section: "Stage 1: San Diego Beach — Foundations & Linear Structures"
order: 3
lecture: Lec 3 • IITD Naveen Garg
complexity: Time: O(1) enqueue/dequeue/deque ops | Space: O(n)
---

## Key points
- **FIFO (First-In, First-Out)**: A **Queue** adds at the rear (`enqueue`) and removes from the front (`dequeue`).
- **Circular Array Queue**: Tracks front `f` and next-free-rear `r` modulo `N`; leaves 1 slot empty (`max size = N - 1`) so `f == r` always means empty.
- **Singly Linked List Queue**: `head` = front (`O(1)` `dequeue`), `tail` = rear (`O(1)` `enqueue`). Swapping them breaks `O(1)` removal.
- **Doubly Linked List & Sentinels**: Dummy `header` and `trailer` nodes remove null-pointer edge cases and make all **Deque** operations `O(1)`.
- **Adaptor Pattern**: Build a Stack or Queue simply by wrapping a Deque.
- **Vector, List & Sequence ADTs**: **Vector** uses integer ranks; **List** uses abstract **Positions** (hiding node pointers); **Sequence** supports both via `atRank(r)` and `rankOf(p)`.

## Details



![Queues, Deques & Linked Lists Diagram](/diagrams/dsa/queues-and-linked-lists.svg)
### Circular Array Queue
Instead of shifting elements on `dequeue`, wrap `f` (front) and `r` (next free slot) around array `Q[0..N-1]` using `% N`:

```java
public class ArrayQueue<E> {
    private final E[] q;
    private final int n;
    private int f = 0;
    private int r = 0;

    @SuppressWarnings("unchecked")
    public ArrayQueue(int capacity) {
        this.n = capacity;
        this.q = (E[]) new Object[capacity];
    }

    public int size() {
        return (n - f + r) % n;
    }

    public boolean isEmpty() {
        return f == r;
    }

    public E front() throws QueueEmptyException {
        if (isEmpty()) {
            throw new QueueEmptyException("Queue is empty");
        }
        return q[f];
    }

    public E dequeue() throws QueueEmptyException {
        if (isEmpty()) {
            throw new QueueEmptyException("Queue is empty");
        }
        E elem = q[f];
        q[f] = null;
        f = (f + 1) % n;
        return elem;
    }

    public void enqueue(E o) throws QueueFullException {
        if (size() == n - 1) {
            throw new QueueFullException("Queue is full");
        }
        q[r] = o;
        r = (r + 1) % n;
    }
}
```

### Deque & Doubly Linked Lists
A **Double-Ended Queue (Deque)** supports `insertFirst`, `insertLast`, `removeFirst`, `removeLast`, `first`, and `last` in `O(1)` time. Using a **Doubly Linked List** (`prev` and `next` pointers) with dummy `header` and `trailer` sentinels means you never deal with `null` head/tail special cases.

**Adaptor Pattern (reusing a Deque)**:
- **Stack**: `push(o)` → `insertLast(o)`, `pop()` → `removeLast()`, `top()` → `last()`.
- **Queue**: `enqueue(o)` → `insertLast(o)`, `dequeue()` → `removeFirst()`, `front()` → `first()`.

### Vector, List & Sequence ADTs
Exposing raw `Node` objects leaks implementation details (arrays don't have nodes). The **Position ADT** (`element()`) gives a clean handle to a logical spot in the container.

| Operation | Array-Based Vector / Sequence | Doubly Linked List / Sequence |
| :--- | :--- | :--- |
| `size()`, `isEmpty()` | `O(1)` | `O(1)` |
| `elemAtRank(r)`, `replaceAtRank(r, e)` | `O(1)` | `O(n)` (walk from closer end) |
| `insertAtRank(r, e)`, `removeAtRank(r)` | `O(n)` (shift elements) | `O(n)` (find rank) + `O(1)` relink |
| `insertBefore(p, e)`, `insertAfter(p, e)`, `remove(p)` | `O(n)` | `O(1)` |
| `atRank(r)`, `rankOf(p)` | `O(1)` | `O(n)` |

Tip: In a doubly linked list, `nodeAtRank(rank)` walks forward from `header` if `rank ≤ size() / 2` and backward from `trailer` otherwise—halving the work while staying `O(n)`.

## Interview trap
In a circular array queue, letting all `N` slots fill up makes `f == r` ambiguous between **empty** and **full**. Either cap capacity at `N - 1` or track an explicit `count` variable. Also, never put the queue's front at the `tail` of a singly linked list—deleting from the tail takes `O(n)` to find the previous node!
