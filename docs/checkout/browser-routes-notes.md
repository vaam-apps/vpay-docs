---
title: No Idempotency-Key, and CORS on this nest only
description: A double-tap gets a 200 and a 409; the merchant nest has no CORS layer.
status: built
sources:
  - docs/flows/browser-checkout.md

skills:
  - vpay-checkout
---

# No Idempotency-Key, and CORS on this nest only

Part of [The browser checkout routes](/checkout/browser-routes).

**No `Idempotency-Key`.** A custom header forces a CORS preflight, and Stripe.js sends none. What stops a double-tap becoming two charges is what always did: the confirm refuses an intent that already has a charge, and a unique index refuses even a race. A double-tap gets a `200` and a `409`.

**CORS is on this nest only** (`allow_origin(Any)`, no credentials). The merchant `/v1` nest has no CORS layer, so a browser is never invited to send a merchant token cross-origin.
