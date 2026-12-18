---
title: Payment-method types
description: The payer picks a network and vpay picks the rail, since v0.12.0.
status: partial
sources:
  - docs/rfc/0008-payment-method-routing.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
skills:
  - vpay-payments
---

# Payment-method types

Since v0.12.0 a **payment-method type** is separate from a rail. A type is what the payer uses, such as `mtn_wallet` or `orange_wallet`. A rail is the adapter that processes it, and each rail declares the types it serves (`notchpay` serves both).

`payment_method_types` takes either. A rail code still means that rail, pinned. A type lets vpay choose.

On a confirm by type, a router in `vpay-core`:

1. keeps the rails that serve the type, are enabled and settle the currency;
2. ranks them;
3. charges the first;
4. records why in the charge's transaction.

The ranking has one provisional component, a weight the operator configures. The fee is the next component and is not built. No measured quantity moves traffic on its own. A decline never moves the intent to another rail.

Since v0.13.0 a routed charge can be refunded under its type. Since v0.14.0 `payment_method_details` names the charge's type and rail. The ranking is on no `/v1` object. Neither SDK can send a confirm by type.

Status: <Status s="partial" /> Proven against WireMock and a real Postgres. The checkout page's rendering of a type is untested. Full pages: [the merchant API](/api/) and [the provider port](/rails/provider-port).
