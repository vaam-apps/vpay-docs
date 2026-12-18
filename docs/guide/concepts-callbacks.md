---
title: Callbacks are hints
description: A rail callback never changes state; only an authenticated status query does.
status: unproven
sources:
  - docs/flows/reconciler.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
skills:
  - vpay-reconciler
---

# Callbacks are hints

Mobile-money callbacks are usually unauthenticated and unsigned, and can be late, missing or duplicated. So a callback **never changes state**.

`POST /provider/{code}/callback` asks the adapter's `parse_callback` for **identifiers only**, never a status, and enqueues a status query. `parse_callback` is synchronous on purpose: it cannot make a network call, so it cannot sneak in a status. Only vpay's **authenticated status query** to the rail moves money.

Since v0.12.0, on Notch Pay only (the one rail whose signature vpay checks), a failed check enqueues nothing. A passing callback is still a hint.

A missed callback costs only latency: the poll ladder queries the rail anyway.

- MTN's documentation says it sends a callback once and never retries.
- No Orange source says either way.
- Notch Pay's reference asks for a `200` so that it does not retry. vpay answers `202`; whether that counts is open.

::: warning Never received from a real rail
Proven against WireMock only. No rail has called the route. On 2026-10-24 Notch Pay's sandbox sent four webhooks to a capture endpoint, the check verified them offline, and none reached vpay.
:::

Full page: [Reconciler](/payments/reconciler).
