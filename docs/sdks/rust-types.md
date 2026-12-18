---
title: "Rust SDK: payment-method types"
description: PaymentMethodType, payment_method_details and the resources the client exposes.
status: built
sources:
  - sdks/rust
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Payment-method types

Part of [Rust SDK](/sdks/rust).

`PaymentMethodType`, which a create's `payment_method_types` takes, gained two **payment-method types** in v0.12.0: `MtnWallet` and `OrangeWallet` (`mtn_wallet`, `orange_wallet` on the wire).

A type names the payer's wallet network and leaves the server's router to pick the rail at confirm ([Payment lifecycle](/payments/lifecycle#which-rail-a-confirm-reaches)). The three rail codes still mean that rail, pinned, and one list may mix both.

A type needs a server with migration `0053`, and an older one refuses it as an unknown rail. The enum is `#[non_exhaustive]`, so the new variants break no caller.

`ConfirmPaymentIntentParams` still has rail variants only, so this SDK cannot confirm by type or pin a rail with `payment_method_options[<type>][rail]`: a dated ⛔ in the matrix.

## `payment_method_details`

Since v0.14.0 `PaymentIntent::payment_method_details` is an `Option<PaymentMethodDetails>`: `None` until the intent has a charge, then `PaymentMethodDetails { method_type: Option<String>, rail: String }` (`type` on the wire, `None` where the charge records none).

It is `#[serde(default)]`, so an older vpay that omits the key still decodes.
