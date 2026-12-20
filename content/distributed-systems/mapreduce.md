---
title: MapReduce
summary: Batch processing model splitting work into parallel map tasks and shuffled reduce aggregations across thousands of computers.
section: Distributed Systems
order: 1
sketch: /pages/page-01.png
---

## Key points

- Distributed Systems are a set of cooperative computers working together to achieve a coherent task by communicating over a network.
- Distributing computation across machines improves four core properties: **Performance**, **Fault Tolerance**, **Physical Distribution**, and **Security**.
- **MapReduce** is designed to process massive amounts of data in parallel across multiple or thousands of computers.
- The general flow maps independent inputs into key-value pairs, groups them by key into intermediate buckets, and reduces each bucket to an aggregated count.

## Details

### MapReduce Execution Flow

1. **Map Phase (Parallel Inputs)**:
   - `Input 1` → **MAP** → `(a, 1)`, `(a, 1)`
   - `Input 2` → **MAP** → `(b, 1)`, `(b, 1)`
   - `Input 3` → **MAP** → `(c, 1)`
2. **Shuffle / Grouping Buckets**:
   - Bucket `a`: `(a, 1)`, `(a, 1)`
   - Bucket `b`: `(b, 1)`, `(b, 1)`
   - Bucket `c`: `(c, 1)`
3. **Reduce Phase**:
   - Bucket `a` → **Reduce** → `a, 2`
   - Bucket `b` → **Reduce** → `b, 2`
   - Bucket `c` → **Reduce** → `c, 1`

### End-to-End Word Count Pipeline

The end-to-end **MapReduce Process** follows a five-stage pipeline: `Input → Splitting → Mapping → Shuffling → Reducing → Final result`.

| Stage | Data Transformation |
| :--- | :--- |
| **Input** | Three lines: `Dear Bear` / `Car Car` / `River Bear` |
| **Splitting** | Split into three records: `Deer, Bear`, `Car Car`, `River Bear` |
| **Mapping** | Emit key-value pairs: `Deer → 1`, `Bear → 1`, `Car → 1`, `Car → 1`, `River → 1`, `Bear → 1` |
| **Shuffling** | Group identical keys together: `[Bear → 1, Bear → 1]`, `[Deer → 1]`, `[River → 1]`, `[Car → 1, Car → 1]` |
| **Reducing** | Aggregate counts per key: `Bear → 2`, `Deer → 1`, `River → 1`, `Car → 2` |
| **Final Result** | `Bear → 2`, `Deer → 1`, `River → 1`, `Car → 2` |
