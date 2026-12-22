---
title: Dictionaries & Binary Search
summary: Dictionary ADT, binary search (recursive & iterative), lower bounds on unsorted search, and hashing with chaining.
section: "Stage 2: Arizona Desert — Dictionaries & Hashing"
order: 4
lecture: Lec 4 • IITD Naveen Garg
complexity: Time: O(log n) Binary Search / O(1 + α) Chaining | Space: O(n + m)
---

## Key points
- **Dictionary ADT**: Stores `(key, element)` pairs for `findElem(k)`, `insertItem(k, e)`, and `removeElem(k)`, returning `null` (or `NIL`) if missing. Only requires keys to be comparable for equality (`==`).
- **Binary Search**: Halves a sorted array on every step for `O(log n)` time; searching an unsorted array has an `Ω(n)` lower bound.
- **Sequence Trade-offs**: Unordered lists give `O(1)` insert / `O(n)` search (great for logs); ordered arrays give `O(log n)` search / `O(n)` insert (great for static lookup tables).
- **Direct Addressing vs. Hashing**: Direct addressing (`table[key]`) gives `O(1)` time but wastes `O(r)` space when key universe `r ≫ n`; **hash tables** shrink this to `O(n + m)` space.
- **Chaining Analysis**: With load factor `α = n / m` and **simple uniform hashing**, both successful and unsuccessful searches take `Θ(1 + α)` expected time.

## Details



![Dictionaries & Binary Search Diagram](/diagrams/dsa/dictionaries.svg)
### Binary Search (Recursive)
```java
public static int binarySearch(int[] a, int k, int low, int high) {
    if (low > high) {
        return -1; // not found
    }
    int mid = low + (high - low) / 2;
    if (k == a[mid]) {
        return mid;
    } else if (k < a[mid]) {
        return binarySearch(a, k, low, mid - 1);
    } else {
        return binarySearch(a, k, mid + 1, high);
    }
}
```
Because arrays support `O(1)` random access, each comparison cuts the search space in half, giving `O(log n)` time.

### Dictionary Implementation Comparison

| Implementation | Search | Insert | Delete | Space |
| :--- | :--- | :--- | :--- | :--- |
| Unordered Array / List | `O(n)` | `O(1)` | `O(n)` | `O(n)` |
| Ordered Array | `O(log n)` | `O(n)` | `O(n)` | `O(n)` |
| Direct Addressing | `O(1)` | `O(1)` | `O(1)` | `O(r)` |
| **Hash Table (Chaining, `n = O(m)`)** | **`O(1)` avg** | **`O(1)` worst** | **`O(1)` worst (DLL)** | **`O(n + m)`** |

### Chaining & Simple Uniform Hashing
A hash function `h: U → {0, 1, ..., m - 1}` maps any key to a table slot in `Θ(1)` time. When two keys land on the same slot (**collision**), **chaining** stores them in a linked list at `T[i]`.

Let load factor `α = n / m` (average items per slot). Under **simple uniform hashing** (every key is equally likely to land in any slot independently):
- **Unsuccessful Search**: Average list length is `α`, so expected time is `Θ(1 + α)`.
- **Successful Search**: When the `i`-th item was inserted, the expected list length was `(i - 1) / m`. Averaging across all `n` items gives `1 + α / 2 - α / (2n)`, which is still **`Θ(1 + α)`**.

If we keep `n = O(m)`, then `α = O(1)`—giving `O(1)` expected search, `O(1)` worst-case insert, and `O(1)` worst-case delete (using doubly linked lists).

## Interview trap
Saying "hashing is always `O(1)`" is a classic mistake: `O(1)` is **expected** time assuming `n = O(m)` and uniform hashing. In the worst case (all `n` keys hash to the same slot), search degrades to `Θ(n)`. Also, singly linked chains still take `O(chain length)` to delete because you need the predecessor node.
