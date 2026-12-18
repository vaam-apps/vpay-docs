---
title: "Stripe compatibility: the PaymentIntent object"
description: Divergences in the keys of the PaymentIntent object.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# The PaymentIntent object

Part of [Every divergence](/api/stripe-compat-diverge).

<!-- prettier-ignore -->
| Area | vpay's behaviour |
| --- | --- |
| `metadata`, `customer` | stored and rendered on every read; a `cus_…` that is not yours is a `400` naming `customer` |
| `client_secret` | on `create` and `retrieve` only; absent from `confirm`, `cancel`, `list` and every webhook body |
| `amount_received`, `capture_method`, `confirmation_method` | absent, though stripe-node's types declare them |
| `next_action` | only ever `redirect_to_url`, only on a redirect rail; `null` on a push rail |
| `payment_method_details` | vpay's own key, since v0.14.0: `null` until the intent has a charge, then `{ type, rail }` |

## `payment_method_details`

Stripe has the name on its `Charge`, not on a PaymentIntent, so stripe-node's types do not declare it. It passes the key through untouched and a merchant reads it through `unknown`.

`lifecycle.compat.test.ts` asserts `null` after a cancel and `{ type: "mtn_wallet", rail: "mtn_momo" }` after a confirm.
