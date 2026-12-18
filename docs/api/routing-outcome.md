---
title: "Routing: the outcome and refunds by type"
description: payment_method_details on the intent, refunding a routed charge, and what the SDKs cannot send yet.
status: partial
sources:
  - docs/status/verification/2026-10-24-rail-on-v1.md
  - docs/status/verification/2026-10-24-refund-by-method-type.md
  - docs/sdks/parity.md
skills:
  - vpay-merchant-api
---

# The outcome and refunds by type

Part of [Payment-method types and routing](/api/payment-method-types).

## The outcome is on the intent; the decision is not

Since v0.14.0 every `payment_intent` carries `payment_method_details`: `null` until it has a charge, then `{ "type": …, "rail": … }`.

- `rail` is the rail the charge was made on.
- `type` is the method type the charge records, or `null` where it records none (a rail-code `notchpay` confirm, or a charge from before migration `0053`). It is never inferred from the rail.

It is on the `/v1` routes, the payer's `/v1/browser` routes and every `payment_intent.*` event written since. An older event keeps the thirteen keys it was written with. The ranking that chose the rail stays in vpay's database, on no `/v1` object ([verification](vpay:docs/status/verification/2026-10-24-rail-on-v1.md)).
