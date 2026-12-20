---
title: Adapter
summary: Acts as a translator between an internal Target interface and an external Adaptee SDK without modifying either.
section: Design Patterns
order: 24
sketch: /pages/page-19.png
---

## Key points

- **Structural Pattern** — acts as a translator ("bridge") between two incompatible interfaces without modifying either's code.
- Used in payment gateway integrations (e.g., PhonePe / Stripe) and currency conversion.
- Avoids scattering `if-else` blocks for external SDKs across business logic.

## Details

### Adapter Vocabulary

- **Target (Internal)**: `PaymentProcessor`
- **Adapter**: `StripeAdapter` — implements `PaymentProcessor` and translates calls without `if-else` blocks.
- **Adaptee (External)**: `StripeSDK`

`PaymentProcessor` (Target) ↔ `StripeAdapter` (Adapter) ↔ `StripeSDK` (Adaptee).
