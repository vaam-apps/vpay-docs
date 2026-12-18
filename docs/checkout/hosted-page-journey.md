---
title: The payer's journey
description: Merchant server calls, the vpay page, and push versus redirect rails.
status: partial
sources:
  - docs/runbooks/checkout.md
skills:
  - vpay-checkout
---

# The payer's journey

Part of [the hosted page](/checkout/hosted-page). The merchant's server makes the two credentialed calls. The browser sees only the URL. MTN is a **push** rail, Orange a **redirect** rail.

![A push rail prompts the payer's handset; a redirect rail sends the payer to the rail's own page](/images/rails.svg){.diagram}

1. The merchant creates `POST /v1/payment_intents`, then `POST /v1/checkout/sessions` (`ui_mode` hosted), and redirects the payer to the `url` (secret in the fragment).
2. The page reads `GET /v1/browser/checkout/sessions/{id}`: the session plus the intent and its `client_secret`.
3. **MTN (push).** The page confirms with the `msisdn`, vpay submits, the handset prompts, and the page polls `GET /v1/browser/payment_intents/{id}` until terminal.
4. **Orange (redirect).** The page confirms, vpay submits with its own return page as `return_url`, and answers `next_action.redirect_to_url`. The payer approves on the rail's page and returns to `/c/{id}/return?t=...`. The page polls `GET /v1/browser/checkout/sessions/{id}/return` until terminal.
5. The payer presses Back to merchant and lands on `success_url` or `cancel_url`. vpay sends the signed `payment_intent.succeeded` webhook. Every rail in every test is WireMock.

More: [the return page](/checkout/hosted-page-return).
