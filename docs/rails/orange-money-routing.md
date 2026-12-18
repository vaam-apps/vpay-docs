---
title: Orange in routing by method type
description: orange_wallet is served by orange_money and notchpay; the tie-break favours notchpay.
status: partial
sources:
  - docs/status/verification/2026-10-23-method-type-routing.md
skills:
  - vpay-orange-money
---

# Orange in routing by method type

Part of [Orange Money](/rails/orange-money). Since v0.12.0 `orange_money` serves the payment-method type `orange_wallet`, and so does `notchpay`, a push rail. A confirm by type is routed to one of the two ([merchant API](/api/payment-method-types)). With default equal weights the tie-break sends `orange_wallet` to `notchpay`, so this rail takes an `orange_wallet` payment only when pinned, re-weighted above Notch Pay, or the only eligible rail. A merchant naming the rail code `orange_money` gets this rail, as before.
