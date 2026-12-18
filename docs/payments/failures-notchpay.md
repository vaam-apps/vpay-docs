---
title: Why Notch Pay can say so little
description: A status and no reason, and how canceled, short collections and 409s map.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
skills:
  - vpay-payments
---

# Why Notch Pay can say so little

Part of [Which rail can produce which code](/payments/failures-by-rail). Notch Pay's status read carries a status and no reason. On 2026-10-21 its sandbox, asked through vpay's probe, read its outcome numbers as `complete`, `failed` (other failure), `expired` (timeout) and `canceled` (canceled by user). So `insufficient_funds` is unreachable.

- Since v0.9.1 `canceled` maps to `payer_declined` (it was `provider_error`). Anyone holding the merchant's public key can cancel a payment too ([Notch Pay](/rails/notchpay-risk#the-production-risk)), so `canceled` is evidence of a decline, not proof of whose.
- The "insufficient funds" number read `complete` for less than asked. The adapter refuses it rather than counting a success. Since v0.11.0 that is `NeedsReconciliation` and the worker escalates to `unresolved` on the first such read; it was `Malformed`, retried quietly for 24 hours.
- A `503` or timeout is a transport error, never a decline.

More: [provider_unavailable](/payments/failures-provider-unavailable).
