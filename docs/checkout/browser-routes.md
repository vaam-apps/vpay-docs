---
title: The browser checkout routes
description: Five routes, one uniform 404, no Idempotency-Key and CORS on this nest only.
status: built
sources:
  - docs/flows/browser-checkout.md
skills:
  - vpay-checkout
---

# The routes

Part of [Browser checkout](/checkout/browser).

- `GET /v1/browser/payment_intents/{id}`, params `key` and `client_secret` (query): the intent with its secret, the polling endpoint.
- `POST /v1/browser/payment_intents/{id}/confirm`, params `key`, `client_secret`, `payment_method_data[…]`, `return_url` (form): the same confirm `/v1` performs, scoped to this intent.
- `GET /v1/browser/checkout/sessions/{id}`, `key`, `client_secret`: the checkout session, intent expanded with its secret.
- `GET /v1/browser/checkout/sessions/{id}/return`, `key`, `t`: the same, without the intent's secret.
- `GET /v1/browser/checkout/origins`, `key`: the merchant's allowed framing origins.

Only the confirm writes. There is no create, list or cancel here, and no route answers `401`.

**Every credential failure is the same `404`.** Unknown key, intent not found, another merchant's intent, wrong secret: one byte-identical body. A distinct answer would let a caller enumerate merchants, or learn which intents exist before guessing secrets.

More: [idempotency and CORS](/checkout/browser-routes-notes).
