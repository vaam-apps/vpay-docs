---
title: The Notch Pay signature check
description: A hex HMAC-SHA256 of the raw body, and the rate limit that does not exist.
status: partial
sources:
  - docs/status/verification/2026-10-23-webhook-signatures.md
skills:
  - vpay-provider-adapters
---

# The Notch Pay signature check

Part of [Callbacks are hints](/rails/provider-port-callbacks). A verified signature changes nothing about the status query. What the check buys is that an anonymous POST stops pulling a signing rail's polls forward.

On Notch Pay the signature is a hex HMAC-SHA256 of the raw body under the account's Hash Key, in `x-notch-signature`, compared in constant time. The key is `credentials.callback_signing_secret`, with an optional `_previous` for a rotation. With no secret configured the verdict is `NoSecret` and the poll is pulled forward as before, and a livemode deployment refuses to boot that way unless it says `callbacks: { verify: off }`. A rail that declares a check but keeps the default `NotChecked` is answered `Unavailable`, so a missing check fails closed. Each verdict is counted on `vpay_provider_callbacks_total{provider,verdict}`.

It is proven against WireMock and a real Postgres. On 2026-10-24 it answered `Verified` for four real Notch Pay webhooks that a dashboard-registered capture endpoint recorded, run offline: they confirmed the signature is over the raw body ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)). **No Notch Pay webhook has reached a running vpay's route.**

More: [no rate limit](/rails/provider-port-callbacks-rate-limit).
