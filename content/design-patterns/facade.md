---
title: Facade
summary: Provides a single simplified interface over a complex subsystem of auth, serialization, HTTP, and retry components.
section: Design Patterns
order: 25
sketch: /pages/page-19.png
---

## Key points

- **Structural Pattern** — provides a single simplified interface to a complex subsystem of classes, libraries, or microservices.
- Hides orchestration details behind a single callable method.
- Example: `APIClientFacade` hides `AuthTokenProvider`, `JsonSerializer`, `HttpConnection`, and `RetryHandler`.

## Details

### Subsystem Encapsulation

Instead of requiring every caller to manually coordinate:

1. `AuthTokenProvider`
2. `JsonSerializer`
3. `HttpConnection`
4. `RetryHandler`

`APIClientFacade` wraps all four behind a single entry point so clients make one clean call.
