---
title: Visitor
summary: Separates operations (AreaVisitor, DrawVisitor) from fixed element classes (Circle, Square) via double dispatch.
section: Design Patterns
order: 28
sketch: /pages/page-20.png
---

## Key points

- **Behavioral Pattern** — keeps element classes fixed (`Shapes`: `Circle`, `Square`) while allowing new operations (`Visitor` interface: `AreaVisitor`, `DrawVisitor`) to be added easily.
- Uses `element.accept(visitor)` to dispatch to the right operation.
- Scalable only when element classes are fixed.

## Details

### Element and Visitor Structure

```java
class Visitor {}
class Shape {}
class Circle implements Shape {}
class AreaVisitor implements Visitor {
    // do for circle & square
}

Circle c; Square s;
AreaV area; DrawV draw;
c.accept(area);
s.accept(draw);
```

## Interview trap

Adding a new operation (a new `Visitor`) is **easy**; adding a new element (e.g., `Triangle`) is **difficult** because every existing `Visitor` implementation must be updated.
