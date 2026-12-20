---
title: Observer
summary: Subject maintains a subscriber list and notifies decoupled Observers via reactToChange() whenever state changes.
section: Design Patterns
order: 26
sketch: /pages/page-20.png
---

## Key points

- **Behavioral Pattern** (part of 11 behavioral patterns alongside Strategy, Visitor, State, Iterator, Template Method, Memento, Chain of Responsibility, Interpreter, Command, Mediator).
- When one object (**Subject**, e.g. `Stock`) announces a change, any number of **Concrete Observers** react via the `Observer` interface (`reactToChange()`).
- Observers do not know about each other.

## Details

### Subject and Observer Structure

- **Subject (`Stock`)**: Maintains `Observers`, `subscribe()`, `unsubscribe()`, and `setPrice()`.
- **Observer Interface**: Exposes `reactToChange()`.
- **Concrete Observers**: `Display`, `Logger`, `AlertSystem` — each reacts independently when `Stock` calls `setPrice()` and notifies subscribers.
