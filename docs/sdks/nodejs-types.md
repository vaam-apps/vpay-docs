---
title: "Node.js SDK: payment-method types"
description: PaymentMethodType, payment_method_details and what the SDK cannot confirm by type.
status: built
sources:
  - sdks/nodejs
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Payment-method types

Part of [Node.js SDK](/sdks/nodejs).

`PaymentMethodType` holds the three rail codes, `"mtn_momo" | "orange_money" | "notchpay"` (`notchpay` since v0.9.0), and since v0.12.0 two **payment-method types**, `"mtn_wallet" | "orange_wallet"`.

A type names the payer's wallet network and leaves the server's router to pick the rail at confirm ([Payment lifecycle](/payments/lifecycle#which-rail-a-confirm-reaches)). It is meaningful in a create's `payment_method_types` only, and needs a server with migration `0053`; an older one refuses it as an unknown rail.

`ConfirmPaymentIntentParams` still names rail codes only, so this SDK cannot confirm by type or pin a rail with `payment_method_options[<type>][rail]`: a dated ⛔ in the matrix.

## `payment_method_details`

Since v0.14.0 a `PaymentIntent` has `payment_method_details?: PaymentMethodDetails | null`, both exported. It is `null` until the intent has a charge, then `{ type, rail }`, where `type` is `string | null` and is `null` when the charge records none.

It is optional because an older vpay omits the key.
