---
title: Checkout session routes
description: The /v1 and /v1/browser routes for checkout sessions.
status: built
sources:
  - docs/adr/0025-session-customer-onto-intent.md
skills:
  - vpay-checkout
---

# Checkout session routes

Part of [Hosted and embedded checkout](/checkout/hosted).

- **`POST /v1/checkout/sessions`.** Creates a session (with `client_secret`, and `url` when hosted). Refuses an intent that is not `requires_payment_method`, already has a charge, or already has an open session.
- **`GET /v1/checkout/sessions/{id}`.** The session, with `client_secret`.
- **`GET /v1/checkout/sessions`.** A list, no secrets, filterable by `payment_intent` and, since vpay 0.6.0, by the session's `customer`.
- **`POST /v1/checkout/sessions/{id}/expire`.** `open` to `expired`. `409` if the payer is mid-payment.

More: [the browser routes](/checkout/hosted-routes-browser).
