---
title: Singleton
summary: Ensures a single shared instance is initialized once and reused safely across threads using a mutex.
section: Design Patterns
order: 20
sketch: /pages/page-15.png
---

## Key points

- **Creational Pattern** — ensures a single instance (e.g., a single logger function) is initialized once and reused.
- Works in single-threaded applications, **but fails in multithreaded apps** without synchronization.
- **Solution**: Use a **mutex** so `Thread A` acquires the lock and initializes while `Thread B` blocks until `Thread A` unlocks.

## Details

### Thread-Safe Initialization

Without locking, two threads calling `getInstance()` concurrently can both see `instance == null` and construct two separate instances.

- **Mutex Flow**: `Thread A` acquires the lock and executes; `Thread B` hits the same lock and is blocked until `Thread A` unlocks, ensuring safe sequential initialization.

## Interview trap

In Java, if you use double-checked locking (`if (instance == null)` outside and inside `synchronized`), the `instance` field **must** be `volatile` to prevent instruction reordering from exposing a half-constructed object.
