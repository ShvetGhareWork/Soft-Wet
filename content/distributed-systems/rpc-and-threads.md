---
title: RPC and Threads
summary: Remote Procedure Calls simplify network communication while threads, event loops, mutexes, and channels manage concurrency.
section: Distributed Systems
order: 2
sketch: /pages/page-02.png
---

## Key points

- A **Thread** is the smallest unit in a program execution, introduced primarily to support **concurrency**.
- **I/O Concurrency** handles multiple input and output operations at the same time without blocking other tasks; **Parallelism** executes multiple threads at the exact same time.
- Spawning threads incurs **Thread Overhead** across four dimensions: **Memory**, **CPU**, **Scheduling**, and **Synchronization (`sync`)** — not preferred for small tasks.
- **Event-Driven / Asynchronous Programming** uses a single thread with an OS callback/promise event loop for I/O-heavy workloads.
- **Remote Procedure Call (RPC)** consists of **Marshalling**, **Binding**, and **Threads**.

## Details

### Process and Thread States

The operating system tracks and schedules execution across three states: **Running**, **Blocked**, and **Ready**.

- **Process** → **Program Counter** → transitions across **Running**, **Blocked**, and **Ready**.
- Multiple threads execute within the process — for example, `Thread 1` (Calculating Data) → `Thread 2` → `Thread 3` (Handling Input) — all **Managed by Thread Schedulers**.

### Thread Overhead vs. Event-Driven Programming

Threads are worthwhile when tasks are parallel (huge tasks) or independent I/O-bound workloads, and are **not preferred for small tasks**.

For I/O-heavy workloads, **Event-Driven or Asynchronous Programming** uses a **single thread** to handle all requests via an event loop:

1. A **Read/Write** operation is initiated and **handed to the OS with a callback or promise**.
2. The single thread **makes an event loop of inputs**, continuing to **serve other requests** without blocking.
3. Once the OS completes the I/O (**work done**), the event loop **picks it up and completes** the **execution**.

### Remote Procedure Call (RPC)

**RPC** is designed to make network communication easy and consists of three core components:

1. **Marshalling**: Formatting data into network packets.
2. **Binding**: How clients connect to the server.
3. **Threads**: Managing concurrent processes and operations.

### Concurrency Problems and Synchronization

- **Race Condition**: `Thread 1` and `Thread 2` both reading and writing to `SHARED DATA`, resulting in **Overwrites** and **Collisions**.
- **Deadlocks**: `Thread A` and `Thread B` pointing to each other in a **Circular Waiting** cycle, where neither can proceed.
- **Mutexes**: Mutual exclusion mechanisms — `mu.lock` and `unlock` mechanisms in Go.
- **Channels**: Communication primitives for coordinating concurrent routines.

## Interview trap

Do not equate concurrency with parallelism. Concurrency is about structuring I/O and tasks so other work progresses while one task waits; parallelism is simultaneous execution on multiple cores.
