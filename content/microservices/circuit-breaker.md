---
title: Circuit Breaker
summary: Resilience4j Closed/Open/Half-Open state machine and Retry Pattern with exponential backoff and jitter to stop retry storms.
section: Microservices
order: 15
sketch: /pages/page-10.png
---

## Key points

- A **Circuit Breaker** (`Client → API Gateway [Fallback] → Breaker [open/closed] → Service`) monitors service failures and automatically cuts connections to a struggling service.
- In Spring Boot, configured via `@CircuitBreaker(name = "", fallbackMethod = "")`.
- Operates in three states: **Closed (Normal)**, **Open (Crashing)**, and **Half-Open (Testing Recovery)**.
- To avoid a **Retry Storm**, requests follow the strict order: **`Client → Retry Block (Max 3 retries) → Circuit Breaker → External Service`**.

## Details

### Circuit Breaker States

1. **Closed (Normal)**: All requests pass through to the service.
2. **Open (Crashing)**: If failures reach a specific threshold, the breaker trips open and short-circuits requests to the fallback.
3. **Half-Open (Testing Recovery)**: After a predefined amount of time, the breaker allows a limited number of requests through. If they succeed, it transitions back to **Closed**; if not, it trips **Open** again.

### Retry Pattern & Preventing Retry Storms

Retries should apply **only to transient network errors** (e.g., `HTTP 503`, `HTTP 429 Too Many Requests`), following:

`Client → Retry Block (Max 3 retries) → Circuit Breaker → External Service`

Once a threshold of requests fail, the circuit breaker opens and deflects the surge.

- **Exponential Backoff**: Increasing wait time exponentially (`100ms → 200ms → 400ms → 800ms`).
- **Jitter**: Adding random noise (`+/- 20`) to the delay.

## Interview trap

Never wrap the Retry Block *outside* an unaware fallback or retry on `4xx` client errors (other than `429`). Retrying `400`/`401`/`404` wastes capacity and worsens cascading failures.
