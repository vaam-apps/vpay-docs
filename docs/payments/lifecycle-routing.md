---
title: Which rail a confirm reaches
description: A rail code pins a rail; a payment-method type lets vpay route.
status: partial
sources:
  - docs/rfc/0008-payment-method-routing.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
skills:
  - vpay-payments
---

# Which rail a confirm reaches

Part of [Payment lifecycle](/payments/lifecycle). A rail code (`mtn_momo`, `orange_money`, `notchpay`) charges that rail. Since v0.12.0 it may name the payer's wallet network, a **payment-method type** (`mtn_wallet` or `orange_wallet`). Then vpay **routes**: it ranks every enabled rail that serves the type and settles the currency, and charges the first, unless `payment_method_options[<type>][rail]` pins one.

The transaction that opens the charge commits a `routing_decisions` row explaining the choice. It is on no `/v1` object.

Since v0.14.0 that transaction also copies the charge's type and rail onto the intent, shown everywhere as `payment_method_details`: `null` before the charge, `{ type, rail }` after. `type` is `null` where the charge records none (a rail-code `notchpay` confirm, or a charge from before v0.12.0). A declined charge keeps them: it is still the intent's one charge.

The lifecycle does not change, and a decline never moves to another rail. The formula is provisional: one operator-configured weight per rail, equal by default ([RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)).
