---
title: Redis Caching
summary: Cache-aside flow and cache invalidation strategies (TTL, LFU, LRU) to prevent stale data and database overload.
section: Messaging and Caching
order: 11
sketch: /pages/page-07.png
---

## Key points

- **Caching (Redis)** stores frequently accessed data in a temporary storage layer to avoid hitting the database on every request.
- Without caching, thousands of concurrent requests put the DB under immense workload, causing latency spikes and failures.
- **Cache-Aside Flow**: Check Redis first; on a hit return cached data, on a miss fetch from DB and write to Redis with a **TTL**.
- **Cache Invalidation** handles stale data after DB updates using **TTL**, **LFU**, or **LRU**.

## Details

### Cache-Aside Flow

`API Client` → `App Server` → checks `Redis Cache`:

- **Hit**: Return data from Redis.
- **Miss**: Fetch from `DB`, then write the data to Redis cache with a **TTL** so subsequent calls hit the cache.

### Cache Invalidation Strategies

When the **DB is updated**, the **cache holds stale data**. Cache invalidation handles this in three ways:

1. **Time to Live (TTL)**: Automatically deletes the entry after a certain amount of time.
2. **Least Frequently Used (LFU)**: Tracks access metrics; drops an entry if not accessed for a considerable time.
3. **Least Recently Used (LRU)**: Tracks count/popularity metrics; drops entries unused for a long time.
