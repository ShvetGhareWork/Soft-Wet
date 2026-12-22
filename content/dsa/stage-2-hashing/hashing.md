---
title: Hash Functions & Open Addressing
summary: Hash-code maps (Horner's polynomial), compression maps (division, multiplication, MAD), universal hashing, linear probing, and double hashing.
section: "Stage 2: Arizona Desert — Dictionaries & Hashing"
order: 5
lecture: Lec 5 • IITD Naveen Garg
complexity: Time: O(1/(1-α)) expected probing | Space: O(m)
---

## Key points
- **Two-Stage Hashing**: First turn the key into an integer (**hash-code map**), then shrink it into `[0, m - 1]` (**compression map**).
- **Polynomial Accumulation**: For strings, compute `∑ a_i · xⁱ` using **Horner's rule** (`x ∈ {33, 37, 39, 41}`) so anagrams don't collide like they do with simple character sums.
- **Compression Maps**: **Division** (`k mod m` with prime `m` far from `2ᵖ`), **Multiplication** (`⌊m(kA mod 1)⌋` with `A = (√5 - 1) / 2`), and **MAD** (`|ak + b| mod N`).
- **Universal Hashing**: Pick `h` randomly from a family `H` where `Pr[h(k) = h(l)] ≤ 1 / m` so no fixed input can force worst-case collisions.
- **Open Addressing**: Stores all items inside `T[0..m-1]` (`α = n / m < 1`) using a probe sequence; deletions must leave **tombstones** so searches don't stop early.

## Details



![Hash Functions & Open Addressing Diagram](/diagrams/dsa/hashing.svg)
### Hash-Code & Compression Maps
**1. Hash-Code Maps (Key → Integer)**:
- *Integer cast*: Use the raw bits for `≤ 32`-bit numbers.
- *Component sum*: Add 32-bit chunks for `long`/`double` (avoid for strings—`"cat"` and `"act"` give the same sum).
- *Polynomial accumulation*: `a₀ + x(a₁ + x(a₂ + ... + x · a_{n-1}))` via Horner's rule, ignoring integer overflow.

**2. Compression Maps (Integer → `[0, m - 1]`)**:
- **Division**: `h(k) = k mod m`. Pick `m` prime and not close to a power of 2 (`m = 2ᵉ` only looks at the last `e` bits).
- **Multiplication (Fibonacci Hashing)**: `h(k) = ⌊m(kA mod 1)⌋` where `m = 2ᵖ` works fine and Knuth recommends `A = (√5 - 1) / 2 ≈ 0.618`.
- **MAD (Multiply-Add-Divide)**: `h(k) = |ak + b| mod N` with `a ∤ N` (`a` does not divide `N`).

### Open Addressing: Linear Probing & Double Hashing
In open addressing, every slot is in the table itself (`α < 1`). On a collision, we follow a probe sequence until we find an empty slot.

```java
public void linearProbingInsert(Integer[] table, int k, Integer tombstone) {
    int m = table.length;
    int probe = Math.floorMod(hash(k), m);
    int start = probe;

    while (table[probe] != null && !table[probe].equals(tombstone)) {
        probe = (probe + 1) % m;
        if (probe == start) {
            throw new IllegalStateException("Hash table is full");
        }
    }
    table[probe] = k;
}
```

- **Deletion & Tombstones**: Writing `null` on delete breaks the probe chain for keys placed after it. Instead, write a **tombstone** (`X`):
  - **Search** skips over `X` and keeps probing.
  - **Insert** can overwrite `X`.
  - **Rehash** clears accumulated tombstones if the table slows down.
- **Double Hashing**: Start at `h₁(k)` and step by `h₂(k)`: `probe = (probe + h₂(k)) % m`. With prime `m` (e.g., `h₁(k) = k mod 13`, `h₂(k) = 8 - (k mod 8)`), it avoids linear clustering and visits all slots.

### Expected Probe Complexity (`α < 1`)
Under uniform hashing (probability `1 - α` of hitting an empty slot):

| Method | Unsuccessful Search | Successful Search |
| :--- | :--- | :--- |
| **Chaining** | `O(1 + α)` | `O(1 + α)` |
| **Open Addressing (Uniform)** | `O(1 / (1 - α))` | `O((1 / α) · ln(1 / (1 - α)))` |

## Interview trap
Deleting from an open-addressed table by setting the slot to `null` silently breaks lookups for keys that collided past that slot. You **must** use a tombstone (or backward-shift elements), and if too many tombstones build up, lookups still degrade toward `O(m)` until a **rehash** cleans them out.
