---
title: Hosted and embedded modes
description: What the merchant gets, where the payer ends up, and how each is framed.
status: built
sources:
  - docs/flows/hosted-checkout.md
skills:
  - vpay-checkout
---

# The two modes

Part of [Hosted and embedded checkout](/checkout/hosted).

- **Hosted.** The merchant's server gets a `url` and redirects the payer to it. A browser loads `{checkout.public_base_url}/c/{cs_id}?key={pk}#{client_secret}`. `Content-Security-Policy` is `frame-ancestors 'none'`. Create requires `success_url` **and** `cancel_url`. The payer ends at `success_url` or `cancel_url`, top level.
- **Embedded.** The server gets a `client_secret` and hands it to `@vaam-apps/vpay-stripe-js`'s `initEmbeddedCheckout`. A browser loads `{checkout.public_base_url}/e/{cs_id}?key={pk}#{client_secret}`. `frame-ancestors` is the merchant's `checkout_origins`. Create requires `return_url`. The payer ends at `return_url`, plus a `vpay:complete` message to the framing page.

Both modes render the same screens from the same state machine. The mode is fixed on the session at create, and the page refuses to run in the wrong one: `/c/{id}` refuses if it _is_ framed, `/e/{id}` refuses if it is _not_.

A merchant can also open the **hosted** page in a popup with `openCheckoutPopup`: see [Browser checkout](/checkout/browser-popup#popup).
