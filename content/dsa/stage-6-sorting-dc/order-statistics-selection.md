---
title: Order Statistics & Closest Pair of Points
summary: Linear expected-time Quickselect, worst-case O(n) median-of-medians (groups of 9), and O(n log n) 2D Closest Pair of Points using a d × 2d strip bound of at most 6 points.
section: Stage 6: Kansas & Chicago — Sorting, Selection & D&C
order: 18
lecture: Lec 36 • IITD Naveen Garg
complexity: Selection: O(n) expected / O(n) worst-case (BFPRT); Closest Pair: O(n log n)
---

## Key points
- **Rank & Selection**: An element's **rank** is its 0-based index in sorted order. Finding the `k`-th smallest element means finding the element of rank `k - 1`.
- **Quickselect**: Works like Quicksort, but after partitioning around a pivot, recurses on **only one side** (left or right), giving `O(n)` expected time.
- **Worst-Case `O(n)` Selection (Median of Medians)**: Split into groups of 9, find each group's median, and recursively pick the median of those medians as the pivot. This guarantees a balanced split and `O(n)` worst-case time.
- **2D Closest Pair of Points**: Brute force is `O(n²)`. D&C splits points by `x`-coordinate, finds `d = min(d₁, d₂)` recursively, and checks only points within `±d` of the dividing line.
- **The 6-Point Strip Trick**: Any point `q ∈ R_A` only needs to be compared against points in `R_B` inside a `d × 2d` box. Since points in `R_B` are at least `d` apart, at most **6** points fit in that box—keeping the merge step `O(n)` and total time `O(n log n)`.

## Details



![Order Statistics & Closest Pair of Points Diagram](/diagrams/dsa/order-statistics-selection.svg)
### 1. Quickselect (Finding the `k`-th Smallest)
Given `n` unsorted elements, find the element at rank `k - 1`:
1. If `n ≤ 1`, return the single element.
2. Pick a pivot and partition into `left` (`< pivot`), `pivot`, and `right` (`> pivot`).
3. Let `r = rank(pivot)` (its index after partitioning):
   - If `k - 1 == r`: return `pivot`.
   - If `k - 1 < r`: recurse on `left` for the `k`-th smallest.
   - If `k - 1 > r`: recurse on `right` for the `(k - r - 1)`-th smallest.

| Pivot Strategy | Expected Time | Worst-Case Time | Notes |
| :--- | :--- | :--- | :--- |
| Sort + Index | `O(n log n)` | `O(n log n)` | Simple, not optimal |
| Random Pivot (Quickselect) | `O(n)` | `O(n²)` | Fastest in practice |
| Median-of-Medians (groups of 9) | `O(n)` | `O(n)` | Guaranteed linear worst case |

### 2. Worst-Case `O(n)` Selection (Groups of 9)
To guarantee we never get a bad `1 : n - 1` split:
1. Divide the `n` elements into `⌊n / 9⌋` groups of 9.
2. Find the median of each group of 9 (`O(1)` per group).
3. Recursively call `select` to find the **median of those group medians**, and use it as the pivot.

**Why it's `O(n)`**: The median of medians is larger than at least half of the group medians, and each of those is larger than 4 elements in its group. So every step safely throws away a constant fraction of the array.

### 3. Closest Pair of Points in 2D
Checking all pairs takes `C(n, 2) = O(n²)`. Divide & Conquer brings it down to `O(n log n)`:
1. **Pre-sort** points once by `x` (`px`) and once by `y` (`py`) in `O(n log n)`.
2. **Base case (`n < 4`)**: Check all pairs directly in `O(1)`.
3. **Divide**: Split into left half `A` (`⌊n / 2⌋`) and right half `B` (`⌈n / 2⌉`) by `x`-coordinate.
4. **Conquer**: Recursively find closest distance `d₁` in `A` and `d₂` in `B`. Let `d = min(d₁, d₂)`.
5. **Combine (Strip Check)**:
   - Any closer cross-pair must lie within horizontal distance `d` of the dividing line (`R_A` on the left, `R_B` on the right).
   - Scan points in the strip in `y`-sorted order (using `py` in `O(n)` time).
   - For any point `q ∈ R_A`, only check points in `R_B` with `y` in `[q.y - d, q.y + d]` (a `d × 2d` box).
   - Because all points in `R_B` are at distance `≥ d₂ ≥ d` from each other, at most **6** points of `R_B` can fit inside that `d × 2d` box!
   - So the strip check takes `O(n)` time.

**Recurrence** (after the initial `O(n log n)` sort):
- `t(n) = c` for `n < 4`
- `t(n) = t(⌈n / 2⌉) + t(⌊n / 2⌋) + a · n → O(n log n)`

```java
import java.util.*;

public class ClosestPair {
    public record Point(double x, double y) {}

    public static double closestPair(Point[] pts) {
        Point[] px = pts.clone();
        Arrays.sort(px, Comparator.comparingDouble(Point::x));
        Point[] py = pts.clone();
        Arrays.sort(py, Comparator.comparingDouble(Point::y));
        return solve(px, py);
    }

    private static double solve(Point[] px, Point[] py) {
        int n = px.length;
        if (n < 4) {
            double best = Double.POSITIVE_INFINITY;
            for (int i = 0; i < n; i++) {
                for (int j = i + 1; j < n; j++) {
                    best = Math.min(best, dist(px[i], px[j]));
                }
            }
            return best;
        }

        int mid = n / 2;
        double midX = px[mid].x();
        Point[] leftX = Arrays.copyOfRange(px, 0, mid);
        Point[] rightX = Arrays.copyOfRange(px, mid, n);

        List<Point> leftYList = new ArrayList<>(mid);
        List<Point> rightYList = new ArrayList<>(n - mid);
        for (Point p : py) {
            if (p.x() < midX || (p.x() == midX && leftYList.size() < mid)) {
                leftYList.add(p);
            } else {
                rightYList.add(p);
            }
        }

        double d = Math.min(
            solve(leftX, leftYList.toArray(new Point[0])),
            solve(rightX, rightYList.toArray(new Point[0]))
        );

        List<Point> strip = new ArrayList<>();
        for (Point p : py) {
            if (Math.abs(p.x() - midX) < d) {
                strip.add(p);
            }
        }

        for (int i = 0; i < strip.size(); i++) {
            for (int j = i + 1; j < strip.size() && (strip.get(j).y() - strip.get(i).y()) < d; j++) {
                d = Math.min(d, dist(strip.get(i), strip.get(j)));
            }
        }
        return d;
    }

    private static double dist(Point a, Point b) {
        return Math.hypot(a.x() - b.x(), a.y() - b.y());
    }
}
```

## Interview trap
Do **not** sort the strip by `y`-coordinate inside every recursive call—that turns the combine step into `O(n log n)` and degrades the total time to `O(n log² n)`. Keep a pre-sorted `y`-list (or merge `y`-sorted halves in `O(n)`) so the strip scan stays strictly `O(n)` per level.
