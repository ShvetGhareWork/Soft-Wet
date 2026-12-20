---
title: Strategy
summary: Encapsulates interchangeable algorithms in separate classes so a context like TradingBot can swap them at runtime.
section: Design Patterns
order: 27
sketch: /pages/page-20.png
---

## Key points

- **Behavioral Pattern** — encapsulates each algorithm in its own class instead of `if-else` blocks.
- Allows the caller (`TradingBot` context) to swap strategies (`MomentumStrategy`, `MeanReversionStrategy`) at runtime via a `Strategy` interface.

## Details

### Runtime Strategy Swapping

```cpp
class Strategy {};
class MomentumStrategy : public Strategy {};
class MeanRevStrategy : public Strategy {};

int main() {
    MomentumStrategy momStrat;
    bot.setStrategy(&momStrat);
    bot.trade(); // performing strategy
}
```
