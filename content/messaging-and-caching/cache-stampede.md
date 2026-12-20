---
title: Cache Stampede
summary: Thousands of users ask for the same data on expiry, overloading the DB; fix with TTL jitter and promise coalescing.
section: Messaging and Caching
order: 13
sketch: /pages/page-09.png
---

## Key points

- Occurs when thousands of users request the same data at the exact moment its cache entry expires (`User → Redis [expired, miss] → DB → CPU spikes 100%`).
- Every cache miss falls through to the database simultaneously, causing CPU saturation and cascading failures.
- **Introduce Jitter**: Add a random amount of time to the TTL (`TTL + random amount`, e.g., `1–300s`) so keys expire at staggered intervals.
- **Locking & Coalescing**: Out of 10+ concurrent requests, one request locks the key while others wait until it fetches data from the DB, and the same result is provided to all waiting requests once data arrives.

## Details

### 1. TTL Jitter

Instead of assigning a fixed TTL to every cached entry, add random jitter (`TTL + random(1..300s)`). This spreads expirations over a window rather than a single synchronized spike.

### 2. Locking & Promise Coalescing

In Java, you can coalesce concurrent misses per key using a `ConcurrentHashMap` of `CompletableFuture` instances. The first caller inserts a future and loads from the database; concurrent callers receive the same future and await it.

```java
private final ConcurrentHashMap<String, CompletableFuture<String>> inFlight = new ConcurrentHashMap<>();

public String getWithCoalescing(String key) {
    String cached = cache.get(key);
    if (cached != null) return cached;

    CompletableFuture<String> future = inFlight.computeIfAbsent(key, k ->
        CompletableFuture.supplyAsync(() -> {
            try {
                String value = db.fetch(k);
                int jitter = ThreadLocalRandom.current().nextInt(0, 60);
                cache.set(k, value, 300 + jitter);
                return value;
            } finally {
                inFlight.remove(k);
            }
        })
    );
    return future.join();
}
```

## Interview trap

Do not confuse Cache Stampede with Cache Penetration. A stampede happens on valid, popular keys whose TTL just expired; penetration happens when callers repeatedly query keys that do not exist in the database at all (solved with a Bloom filter or null caching).
