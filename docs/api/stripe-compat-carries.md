---
title: "Stripe compatibility: what carries over"
description: The behaviours stripe-node and vpay share unchanged.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# What carries over unchanged

Part of [Stripe SDK compatibility](/api/stripe-compat).

<!-- prettier-ignore -->
| Behaviour | Why it works |
| --- | --- |
| Resource paths | stripe-node hardcodes the same `/v1/payment_intents` paths vpay serves |
| Form encoding | stripe-node's indexed arrays (`payment_method_types[0]=…`) and `%2B` for `+` are what vpay's decoder takes |
| `Idempotency-Key` | stripe-node sends one on every v1 `POST`, which vpay requires |
| Lists and auto-pagination | `autoPagingToArray` needs only `data[].id` and `has_more` |
| Error envelope | `{ error: { type, code, message, param? } }` from the same closed vocabulary |
| `webhooks.constructEvent` | vpay's signature construction is byte-identical; see [Webhooks](/api/webhooks) |
| `err.requestId` | vpay sends `request-id` (the only name stripe-node reads) as well as `x-request-id`, one value |
