---
title: The method type on a charge
description: ChargeRef::method_type, and how notchpay picks its channel.
status: partial
sources:
  - docs/rfc/0008-payment-method-routing.md

skills:
  - vpay-provider-adapters
---

# The method type on a charge

Part of [Notch Pay's capability firsts](/rails/provider-port-capabilities-notchpay).

Since v0.12.0 the port tells an adapter which **payment-method type** the payer chose. `ChargeRef::method_type` is `mtn_wallet` or `orange_wallet`, or none when the charge was confirmed by the code of a rail serving several types (`notchpay`), and on every earlier charge. An adapter serving one type may ignore it. `notchpay` reads it to pick Notch Pay's channel: `cm.mtn` for `mtn_wallet`, `cm.orange` for `orange_wallet`, and its configured `cm.mobile` when there is none. The router in `vpay-core` picks which rail serves a method-type confirm, from `method_types` and the operator's weights; it names no rail ([RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md), 2026-10-23 revision).
