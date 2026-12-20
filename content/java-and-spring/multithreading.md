---
title: Multithreading
summary: Java thread creation via Thread vs Runnable, sleep/interrupts, core Thread API methods, and ThreadPoolTaskExecutor production patterns.
section: Java and Spring
order: 5
sketch: /pages/page-04.png
---

## Key points

- **Concurrency / Multithreading** runs multiple tasks over time, keeping I/O in check so tasks execute in parallel.
- Java distinguishes **Daemon Threads** (infrastructure-level, background tasks) from **Non-Daemon Threads** (user-created for carrying out processes).
- Implementing `Runnable` gives **loose coupling** (class can extend another class), whereas extending `Thread` causes **tight coupling**.
- `Thread.sleep(ms)` pauses a thread inside a `try-catch` for `InterruptedException`; long CPU tasks poll `Thread.interrupted()`.

## Details

### Thread Creation Approaches

| Approach | Code Pattern | Coupling & Extensibility |
| :--- | :--- | :--- |
| **1. Extending `Thread`** | `class MyThread extends Thread { public void run() { ... } }` / `new MyThread().start();` | **Tight Coupling** — cannot extend another class. |
| **2. `Runnable` Interface** | `class MyRunnable implements Runnable { public void run() { ... } }` / `new Thread(new MyRunnable()).start();` | **Loose Coupling** — class can still extend another class. |

```java
class MyRunnable implements Runnable {
    @Override
    public void run() {
        try {
            Thread.sleep(4000);
        } catch (InterruptedException e) {
            return;
        }
    }
}

Thread t1 = new Thread(new MyRunnable());
t1.start();
```

### Thread Sleep, Interrupts, and Status Methods

- **Thread Sleep / Pause**: `Thread.sleep(time)` pauses for `time` milliseconds inside a `try-catch` block handling `InterruptedException`.
- **Thread Interrupt**: Stops a long-running task when another thread calls `.interrupt()`.
  - **Sleeping / Waiting Thread**: Catch `InterruptedException` and `return`.
  - **CPU-Bound / Heavy Work**: Periodically check `Thread.interrupted()` and `return`.
- **Interrupt Status Methods**:
  - `thread.interrupt()` → sets interrupt flag to `true`.
  - `Thread.interrupted()` → returns current value and resets flag to `false`.
  - `thread.isInterrupted()` → returns current value without resetting.

### Core Thread API Methods

1. `getId()`: Returns the identifier of the thread.
2. `getName()`: Returns the current thread name.
3. `getPriority()`: Returns the thread's priority.
4. `setPriority()`: Sets the priority of the thread.
5. `join()`: Waits for the current thread to execute/die before starting the next thread.
6. `getState()`: Returns the state of the thread (`RUNNABLE`, `BLOCKED`, `WAIT`, `TERMINATED`, etc.).
7. `isAlive()`: Returns `true` if not terminated, and vice versa.
8. `isDaemon()`: Returns `true` if it is a daemon thread.
9. `currentThread()`: Returns a reference to the currently executing thread.

### Practical Multithreading Implementations

1. **Seat Loading (`ThreadPoolTaskExecutor`)**: Each show's seats are loaded via a thread using a multithreaded `ThreadPoolTaskExecutor` instead of sequential single-threaded loading.
2. **Message Queues for Notification Services**: Multiple thread configurations achieve high concurrency and high throughput.
3. **Janitor Sweep**: Expired locks are cleaned up via multiple threads instead of sequential execution.
