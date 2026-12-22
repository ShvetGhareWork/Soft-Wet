---
title: Quicksort & Mergesort
summary: Divide-and-conquer sorting via in-place partitioning (Hoare/3-way) and linear-time merging, with randomized Quicksort expected analysis and hybrid Java sort optimizations.
section: Stage 6: Kansas & Chicago — Sorting, Selection & D&C
order: 16
lecture: Lec 10 & Lec 35 • IITD Naveen Garg
complexity: Quicksort: O(n log n) avg / O(n²) worst; Mergesort: O(n log n) worst, O(n) space
---

## Key points
- **Why Divide & Conquer Works**: Splitting an array into two roughly equal halves (`n / 2`) gives `O(n log n)` time. Unbalanced `1 : (n - 1)` splits (like Insertion, Selection, or Bubble Sort) degrade to `O(n²)`.
- **Quicksort**: Picks a pivot, partitions elements around it in-place (`O(log n)`–`O(n)` stack space), and recurses. Runs in `O(n log n)` average time, `O(n²)` worst-case, and is **not stable**.
- **Randomized Quicksort**: Picks a random pivot so no fixed input (like an already sorted array) can trigger the worst case. Every split is equally likely (`1 / n`), giving `O(n log₂ n)` expected comparisons.
- **Mergesort**: Splits into `⌈n / 2⌉` and `⌊n / 2⌋` halves, sorts each, and merges in `O(n)` time. Always `O(n log n)`, **stable**, and needs `O(n)` extra space.
- **Real-World Optimizations**: Switching to Insertion Sort on small subarrays (`n < 7` or `n ≤ 15`), choosing **Median-of-Three** (or pseudo-median of 9) pivots, and **Natural Merge Sort** (merging already-sorted runs) make sorting much faster in practice.

## Details



![Quicksort & Mergesort Diagram](/diagrams/dsa/quicksort-and-mergesort.svg)
### 1. Quicksort & Hoare Partitioning (Lec 10)
Quicksort sorts in three simple steps:
1. **Divide**: Pick a pivot `x` and rearrange `a[p..r]` into `a[p..q]` (all `≤ x`) and `a[q + 1..r]` (all `≥ x`).
2. **Conquer**: Recursively sort `a[p..q]` and `a[q + 1..r]`.
3. **Combine**: Nothing to do—the array is already sorted in place.

```java
public static int partition(int[] a, int p, int r) {
    int x = a[r];
    int i = p - 1;
    int j = r + 1;
    while (true) {
        do {
            j--;
        } while (a[j] > x);
        do {
            i++;
        } while (a[i] < x);
        if (i < j) {
            int temp = a[i];
            a[i] = a[j];
            a[j] = temp;
        } else {
            return j;
        }
    }
}

public static void quicksort(int[] a, int p, int r) {
    if (p < r) {
        int q = partition(a, p, r);
        quicksort(a, p, q);
        quicksort(a, q + 1, r);
    }
}
```

*(Note: Lecture 35 also shows a 3-group in-place variant using the leftmost element as pivot: scan `bigElement ≥ pivot` from the left and `smallElement ≤ pivot` from the right, swap while `bigElement` is left of `smallElement`, then swap the pivot into `smallElement`'s spot.)*

### 2. Quicksort Recurrences (How Split Balance Affects Speed)
Assuming distinct elements:
- **Best Case (even 50/50 split)**:
  `T(n) = 2T(n / 2) + Θ(n) → Θ(n log n)`
- **Worst Case (`1 : n - 1` split, e.g., already sorted / reverse sorted)**:
  `T(n) = T(1) + T(n - 1) + Θ(n) = ∑(k = 1 to n) Θ(k) → Θ(n²)`
- **Constant-Ratio Split (`1/10 : 9/10` — still fast!)**:
  `T(n) = T(n / 10) + T(9n / 10) + Θ(n) → Θ(n log n)`
- **Alternating Lucky & Unlucky Splits**:
  Even if every other split is bad (`L(n) = 2U(n / 2) + Θ(n)` and `U(n) = L(n - 1) + Θ(n)`), it still solves to `Θ(n log n)`.

### 3. Randomized Quicksort
Instead of always picking `a[r]`, swap a random element in `a[p..r]` with `a[r]` first:

```java
import java.util.concurrent.ThreadLocalRandom;

public static int randomizedPartition(int[] a, int p, int r) {
    int i = ThreadLocalRandom.current().nextInt(p, r + 1);
    int temp = a[r];
    a[r] = a[i];
    a[i] = temp;
    return partition(a, p, r);
}

public static void randomizedQuicksort(int[] a, int p, int r) {
    if (p < r) {
        int q = randomizedPartition(a, p, r);
        randomizedQuicksort(a, p, q);
        randomizedQuicksort(a, q + 1, r);
    }
}
```

- Every split `(i - 1) : (n - i)` happens with equal probability `1 / n`.
- Expected recurrence: `T(n) = (1 / n) ∑(i = 1 to n) [T(i - 1) + T(n - i) + n - 1] = O(n log₂ n)`.
- Unlike average-case analysis over random inputs, this expectation holds for **any** input (averaged over the algorithm's random choices).

### 4. Merge Sort & Variants (Lec 35)
Merge Sort splits an array of size `n > 1` into `⌈n / 2⌉` and `⌊n / 2⌋`, sorts each half recursively, and merges them in `O(n + m)` time:
- **Recurrence**: `t(n) = t(⌈n / 2⌉) + t(⌊n / 2⌋) + dn → O(n log n)`.
- **Two Passes**:
  - *Downward pass*: Splits down to single elements (`n` leaves, `n - 1` internal nodes → `O(n)`).
  - *Upward pass*: Merges `O(log n)` levels at `O(n)` work per level.
- **Bottom-Up (Iterative) Merge Sort**: Skips recursion completely—merges runs of size `1 → 2 → 4 → 8...` in `⌈log₂ n⌉` passes (`O(n log n)` time, `O(n)` space).
- **Natural Merge Sort**: Finds already-sorted runs in the input (splitting wherever `a[i] > a[i + 1]`) and merges those, saving passes on partially sorted data.

### 5. `java.util.Arrays.sort` & Comparison Summary
- **Primitives (`int[]`, etc.)**: Uses Quicksort (unstable, no `O(n)` extra array):
  - `n < 7`: Insertion Sort
  - `7 ≤ n ≤ 40`: Median-of-Three (`a[left]`, `a[mid]`, `a[right]`)
  - `n > 40`: Pseudo-median of 9 equally spaced elements (median of 3 group medians)
- **Objects (`Object[]`)**: Uses Merge Sort (stable):
  - `n < 7`: Insertion Sort
  - Skips the merge if `leftLast ≤ rightFirst` (already in order).

| Algorithm | Best Case | Average | Worst Case | Extra Space | Stable? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Insertion / Selection / Bubble | `O(n)` / `O(n²)` / `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes / No / Yes |
| Quicksort | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)`–`O(n)` stack | No |
| Merge Sort | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | Yes |

## Interview trap
Hoare `partition(a, p, r)` returns an index `q` where `a[p..q] ≤ x` and `a[q + 1..r] ≥ x`—it does **not** put the pivot at index `q`. You must recurse on `(p, q)` and `(q + 1, r)`, never `(p, q - 1)` and `(q + 1, r)`, or you risk skipping elements or looping infinitely. Also, on arrays with many duplicates, using strict `<` / `>` instead of `≤` / `≥` in 3-way partitioning can create unbalanced splits.
