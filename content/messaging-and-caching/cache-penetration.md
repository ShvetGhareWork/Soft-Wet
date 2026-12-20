---
title: Cache Penetration
summary: Requests for non-existent keys repeatedly miss the cache and overload the DB; solved with a Bloom filter before querying.
section: Messaging and Caching
order: 12
sketch: /pages/page-07.png
---

## Key points

- **Cache Penetration** happens when an attacker bombards the system with requests for nonexistent keys.
- Every request causes a **cache miss** and falls through to the database, creating heavy **DB load**.
- **Solution — Bloom Filter**: Each key is checked against **hash bits** before querying the DB.
- If any of the mapped hash bit indices is `0`, the key **does not exist**, blocking the DB query immediately.

## Details

### How a Bloom Filter Prevents Cache Penetration

1. Three mathematical hash codes map each key to **3 indices** in a bit array.
2. Before querying the database on a cache miss, the service checks the Bloom filter for those 3 indices.
3. If **any bit at those indices is `0`**, the key definitely **does not exist** in the database, so the request is rejected without touching the DB.
4. Only if all bits are `1` does the request proceed to check the database.

## Interview trap

A Bloom filter can have false positives (all bits are `1` by coincidence from other keys) but **never false negatives** (if any bit is `0`, the key is guaranteed absent).
