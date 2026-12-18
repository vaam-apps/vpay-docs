---
title: Money
description: Amounts are integer minor units, and XAF has no decimals.
status: built
sources:
  - docs/flows/money.md
  - Cargo.toml
skills:
  - vpay-payments
---

# Money

Every amount in vpay is an **integer count of a currency's minor unit**. No floating point is in the money path, and the workspace denies `clippy::float_arithmetic`. Agents load [vpay-payments](skill:vpay-payments).

## XAF is zero-decimal

The Central African CFA franc has no centimes in circulation, so its minor unit **is** its major unit:

```
amount: 5000, currency: "xaf"   →   5,000 FCFA
```

Not 50.00. Stripe treats zero-decimal currencies the same way, so a developer who knows Stripe gets it right by default. A currency with exponent 2, such as EUR, renders `5000` as `50.00`.

Pages: [the conversion point](/payments/money-conversion), [Notch Pay amounts](/payments/money-notchpay), [why EUR](/payments/money-eur), [invariants](/payments/money-invariants), [status](/payments/money-status).
