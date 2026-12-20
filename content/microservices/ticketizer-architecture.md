---
title: Ticketizer Architecture
summary: Preventing concurrent double-bookings using atomic Redis Lua seat-locking scripts and PostgreSQL reconciliation.
section: Microservices
order: 16
sketch: /pages/page-11.png
---

## Key points

- To prevent concurrent double-bookings of the same seat, **Ticketizer** uses **Redis Locking** with **Lua Scripts**.
- Lua scripts execute as a single atomic transaction ("one user input at a time") using Redis Sets and Hashes (`SISMEMBER`, `SREM`, `HSET`, `HEXISTS`, `HDEL`, `SADD`).
- Seats automatically release if kept locked past the expiration window (2 seconds/minutes).
- **Realtime Booking Stats** compare a **Redis snapshot** and **PostgreSQL database** to classify every seat as **Available**, **Locked**, or **Booked**.

## Details

### Execution (`RedisReservationEngine.java`)

1. Loads Lua scripts via `ClassPathResource` with parameters `reservation + seatId, userId`.
2. Checks if the seat is available and maps it:
   - **If available**: Locks the seat and returns `1L`.
   - **If not available**: Blocks and returns `null` (already locked).
3. Automatically releases seats if kept locked for more than 2 seconds/minutes.

### Realtime Booking Stats

A **Redis snapshot** and **PostgreSQL database** are compared to classify every seat as **Available**, **Locked**, or **Booked**.
