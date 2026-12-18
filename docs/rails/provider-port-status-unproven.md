---
title: Provider port parts still unproven
description: Two-step submit, callback registration, method types, refunds and the 401 re-mint.
status: unproven
sources:
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-provider-adapters
---

# Provider port parts still unproven

Part of [status](/rails/provider-port-status).

- **`prepare` and `submit_steps`.** <Status s="unproven" /> Conformance census plus every submit case through `prepare` on `notchpay`, against WireMock and a real Postgres. Notch Pay's sandbox answered the two calls as designed when a probe made them. vpay itself has never run the split against Notch Pay.
- **`ensure_callback_endpoint`, `callback_url_mode`.** <Status s="unproven" /> Two conformance rules over all three rails and integration cases against a WireMock Notch Pay. Never against a real account by vpay. Off by default on `notchpay` since v0.12.0.
- **`method_types`, `ChargeRef::method_type`.** <Status s="unproven" /> Conformance pins each rail's set. Routing and the `cm.mtn` and `cm.orange` channels are proven against WireMock and a real Postgres, never sent by vpay to Notch Pay.

More: [the last parts](/rails/provider-port-status-more).
