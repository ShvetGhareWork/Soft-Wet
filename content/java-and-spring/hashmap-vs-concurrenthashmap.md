---
title: HashMap vs ConcurrentHashMap
summary: Immutability, volatile memory visibility, and how ConcurrentHashMap uses CAS and per-bucket locking instead of whole-map locks.
section: Java and Spring
order: 6
sketch: /pages/page-05.png
---

## Key points

- **Immutability** (`final` variables/classes) ensures thread-safety by preventing concurrent modifications while another thread reads.
- Mutable `HashMap` keys break `hashCode()` bucket placement, risking **data loss, data stealing, and financial exposure**.
- `volatile` guarantees **memory visibility** directly from RAM across CPU buffers, though it does not make compound operations atomic.
- `ConcurrentHashMap` achieves thread-safety via **Lock Striping / Node Locking**, **Compare & Swap (CAS)**, and lock-free `volatile` reads.

## Details

### Immutability and `volatile`

- **Immutability in HashMaps**: `HashMap` calculates the key's `hashCode()` to determine its bucket. If a key is mutable, data can end up in the wrong bucket. Example: marking `accountId` as `private final` ensures no changes can be made once set.
- **`volatile` Behavior (Mutable, Not Thread-Safe)**: Due to CPU buffers, when `Thread A` changes a value, `Thread B` might not see the update immediately. Declaring a variable `volatile` forces reads and writes directly to RAM so all threads see updates immediately.

### Map Implementations Compared

| Map Implementation | Concurrency Behavior | Performance & Mechanism |
| :--- | :--- | :--- |
| **`HashMap`** | Not thread-safe; cannot be used in multithreaded apps. | Concurrent `put`/`get` causes data loss, race conditions, and infinite loops. |
| **`HashTable`** | Thread-safe via whole-map locking. | Locks the entire map during processing → sequential execution → slow performance. |
| **`ConcurrentHashMap`** | Thread-safe via **Lock Striping / Node Locking**. | Locks only the specific bucket being modified (e.g., `Thread A` puts in bucket 0 while `Thread B` writes to bucket 1 simultaneously). |

Inside `ConcurrentHashMap`, inserts use **Compare & Swap (CAS)**: if the target slot is empty, CAS returns `true` (passes, no collision); if data is already present, CAS fails (collision). **Reads take no lock** and rely on `volatile` semantics to fetch the latest value details.

## Interview trap

`volatile` guarantees visibility, not atomicity. Operations like `count++` (read-modify-write) still require synchronization or `AtomicInteger`.
