---
title: Decorator
summary: Wraps an object in composable layers to attach behaviors like logging or rate limiting without modifying original code.
section: Design Patterns
order: 23
sketch: /pages/page-19.png
---

## Key points

- **Structural Pattern** (part of the 7 classical structural patterns alongside Adapter, Facade, Bridge, Composite, Flyweight, Proxy).
- Wraps an object in composable layers to attach new behaviors without modifying the original code or creating subclasses for every combination.
- Supports dynamic stacking at runtime: `new LB(new RL(new Log(new N())))`.

## Details

### Composable Layering Examples

- **Pizza / Order Example**: `MargheritaPizza` (Component) / `Order` (Concrete Component) wrapped by `Decorator base` with `Concrete Decorators` (extra cheese/toppings).
- **Auth & Security Wrapping**: `new LB(new RL(new Log(new N())))` wrapping `BaseSender` with `RateLimiterDecorator` and `LoggingDecorator` for auth/security wrapping.
