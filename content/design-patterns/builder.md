---
title: Builder
summary: Constructs complex objects step-by-step using named, chainable methods to prevent swapped arguments and preserve immutability.
section: Design Patterns
order: 22
sketch: /pages/page-18.png
---

## Key points

- **Creational Pattern** — constructs complex objects step-by-step using named, chainable methods.
- Prevents swapped arguments in large payloads and improves readability and immutability.
- Example: `HttpsRequestBuilder` → `setUrl()`, `method()`, `setBody()`, `build()`.

## Details

### Step-by-Step Construction

Instead of telescoping constructors with many positional parameters (where two `String` arguments can easily be swapped), the **Builder Pattern** exposes named chainable setters ending in `.build()`:

```java
HttpRequest request = new HttpsRequestBuilder()
    .setUrl("https://api.example.com/orders")
    .method("POST")
    .setBody("{\"seatId\": 42}")
    .build();
```
