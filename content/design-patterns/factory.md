---
title: Factory
summary: Factory Method delegates object creation to a helper; Abstract Factory guarantees compatible families of objects across exchanges.
section: Design Patterns
order: 21
sketch: /pages/page-18.png
---

## Key points

- **Factory Method**: Delegates object creation to a helper (e.g. `OrderFactory`) instead of repeating creation logic in 100 places.
- **Abstract Factory**: A factory of factories that prevents incompatible cross-market pairings.
- Built bottom-up to guarantee **100% same exchange** (e.g. never mixing `NASDAQ` orders with `NYSM` market data).

## Details

### Factory Method

Delegates object creation to a helper instead of repeating creation logic in 100 places. For example, `OrderFactory` creates `Order` subclasses (`MarketOrder` or `LimitOrder`) based on conditions.

### Abstract Factory

A factory of factories that prevents incompatible cross-market pairings. Mixing `NASDAQ` orders with `NYSM` market data causes clashes/illegalities.

- `ExchangeConnectorFactory` delegates to:
  - `NYSMFactory` → `NYSMOrderConnector`, `NYSMMarketDataConnector`
  - `NASDAQFactory` → `NASDAQOrderConnector`, `NASDAQMarketDataConnector`
- Built bottom-up to guarantee **100% same exchange**.
