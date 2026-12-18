---
title: What can go wrong with browser checkout
description: No rate limiting, double-taps, and the return trip.
status: partial
sources:
  - docs/flows/browser-checkout.md
skills:
  - vpay-checkout
---

# What can go wrong with browser checkout

Part of [Browser checkout](/checkout/browser).

- **No in-process rate limiting.** 160 bits of secret, the uniform `404` and one-charge-per-intent stand between a guesser and an intent, not a counter. A deployment **must** rate-limit `/v1/browser` at the ingress before serving real payers. Nothing in vpay enforces or checks it.
- **A double-tap is a `409`, not a replay.** A merchant's `/v1` retry under an idempotency key replays the stored response. A payer's retry here re-executes and is refused. It is never a second charge.
- **The return trip decides nothing.** A payer arriving back at `return_url` proves only that a browser was pointed there. Poll, and fulfil from the [webhook](/api/webhooks).
