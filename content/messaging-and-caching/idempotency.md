---
title: Idempotency
summary: Ensuring repeated operations change system state only once using idempotency keys, Redis caching, and atomic putIfAbsent.
section: Messaging and Caching
order: 14
sketch: /pages/page-09.png
---

## Key points

- **Idempotency** ensures that even if an operation is carried out multiple times, the state of the system changes **only once** — crucial for avoiding duplicate emails or multiple payments.
- Prevents double charges when a downstream service processes a request but the **network drops on the return path**.
- Uses a deterministic key such as `SHA(userId, showId, seatId)` stored in Redis with a TTL.
- Mitigates millisecond race conditions using atomic **`write-if-absent`** / **`putIfAbsent()`**.

## Details

### Outbound Failure Scenario

`Service A` sends a `Request` to `Service B`, which `Processes` it successfully, but the **network drops (no response)** on the return path. From `Service A`'s perspective, the request timed out; in reality, the process completed, so without idempotency the customer would be charged twice or more.

### Idempotency Cache Flow (Ticketizer Example)

1. Generate an idempotent key: `SHA(userId, showId, seatId)` → `key` (hash) passed with the request.
2. **Incoming Request** → **Key exists in cache?**
   - **YES**: Return cached response (do not re-process).
   - **NO (First time)**: Process operation and embed the final response in Redis cache with a TTL.

### Race Condition Mitigation & Key Placement

- **Race Condition Mitigation**: If two retries hit at the exact same millisecond across different app instances (double cache miss), use an atomic **`write-if-absent`** / **`putIfAbsent()`** operation. One thread executes successfully while locking the second thread, forcing it to wait or reject until the first finishes.
- **Client-to-Server**: Passed as an **HTTP header**; the `API Gateway` checks headers and Redis before passing the request body (rejecting or returning the cached payload if duplicated).
- **Server-to-Server**: Passed inside the **request body itself** (e.g., via messaging queue / Kafka).

## Interview trap

Checking `cache.get(key)` and then `cache.set(key)` is not atomic — two concurrent retries can both see a cache miss. Always use an atomic `putIfAbsent()` / `SET NX` lock before executing the side effect.
