---
title: Notch Pay names the event under event
description: Before v0.13.0 vpay refused every real Notch Pay webhook.
status: partial
sources:
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
skills:
  - vpay-notchpay
---

# Notch Pay names the event under `event`

Part of [webhook signatures](/rails/notchpay-signatures). **Before v0.13.0, vpay could not read a real Notch Pay webhook.** The deliveries name the event under `event` (`{ "id": "whc_test.…", "event": "payment.complete", "data": {…} }`), not the documented `type`. The adapter read `type` only, so it refused all four as `Malformed` and the route would have answered each `400`.

Since v0.13.0 it reads `event` first, then `type`, and tests built from the delivered bodies prove it. No money depended on it, because the poll ladder settles every charge without a callback, but **an operator registering a dashboard endpoint should run v0.13.0 or later**.
