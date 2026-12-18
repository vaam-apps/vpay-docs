---
title: "SDKs: routing by type"
description: What the SDKs can and cannot send for a payment-method type, and how a refund destination is keyed.
status: partial
sources:
  - docs/status/merchant-sdks.md
skills:
  - vpay-sdks
---

# Routing by type, and refund destinations

Part of [SDKs](/sdks/).

Both SDKs can **create** an intent that names the payer's wallet network (`mtn_wallet`, `orange_wallet`) instead of a rail, and leave the server's router to pick the rail when it is confirmed.

Neither can **confirm** one by type. The server routes such a confirm, and a merchant reaches it through the hosted checkout or raw HTTP. A type needs a server with migration `0053`; an older one refuses it as an unknown rail.

See [Payment lifecycle](/payments/lifecycle#which-rail-a-confirm-reaches) for how the rail is picked, and [merchant-sdks.md](vpay:docs/status/merchant-sdks.md) for the dated gap.

## A refund's `destination`

It is keyed with the same `PaymentMethodType`. Since v0.13.0 the server accepts either the code of the rail the charge was made on or the payment-method type the charge records. So `mtn_wallet` refunds a charge routed by `mtn_wallet`.

Another type, or a type on an older server, is a `400` naming `destination`.

Since v0.14.0 the intent names the rail too, as `payment_method_details.rail`, so its code works as well ([the merchant API](/api/payment-method-types)).

Both SDKs' doc comments describe the type since v0.13.0, and no signature changed. Their aside that no `/v1` object names the rail was stale in v0.14.0 and is corrected in v0.14.1.
