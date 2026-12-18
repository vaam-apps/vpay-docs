---
title: What Notch Pay has not proven
description: Production, webhooks, refunds and the 2026-10-23 changes.
status: unproven
sources:
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
skills:
  - vpay-notchpay
---

# What Notch Pay has not proven

Part of [Notch Pay](/rails/notchpay).

- Notch Pay's production, or any live key.
- A webhook through vpay: none reached a running vpay. An endpoint the probe created through Notch Pay's API, at a public URL, received nothing. One the maintainer registered in the dashboard received four signed webhooks on 2026-10-24, which vpay's signature check verified offline. vpay's own endpoint registration has never run against a real account.
- Any refund. `notchpay::refund` is `ProviderError::NotImplemented`, and the sandbox answered `403` to every `POST /refunds` the probe made.
- What changed on 2026-10-23, through vpay: the two-step submit, the channel following the payer's network, a wrong-network number as `invalid_payer`, immediate escalation of an answer only a person can act on, and the signature check. Each is proven against a WireMock Notch Pay and a real Postgres, and vpay has sent none to Notch Pay. The probe measured Notch Pay's side of the split and of the per-network channels that day, **not through vpay** ([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)).
