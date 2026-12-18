---
title: "SDKs: the parity matrix, resources"
description: Parity of the resources and parameters across the two merchant SDKs.
status: partial
sources:
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# The matrix: resources

Part of [The matrix: transport](/sdks/matrix).

<!-- prettier-ignore -->
| Area | `sdks/rust` | `sdks/nodejs` |
| --- | --- | --- |
| `payment_intents`, `refunds`, `checkout.sessions`, `customers`, `invoices`, `invoice_items`, `account_holders`, `balance`, `events.list` | ✅ | ✅ |
| `payment_intents.confirm` on `notchpay`, the second push rail | ✅ | ✅ |
| `payment_intents.create` with a payment-method type (`mtn_wallet`, `orange_wallet`) beside a rail code | ✅ | ✅ |
| `payment_intents.confirm` by payment-method type, or pinned with `payment_method_options[<type>][rail]` | ⛔ `ConfirmPaymentIntentParams` names rail codes only | ⛔ the same |
| A `payment_intent`'s `payment_method_details`, and a server that omits it (v0.14.0) | ✅ | ✅ |
| The `customer` list filter and `invoices.pay` out of band | ✅ | ✅ |
| `events.retrieve` (the route is served) | ⛔ | ⛔ |
