---
title: "Stripe compatibility: browser client errors"
description: How the browser client reports failures without rejecting.
status: built
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Errors

Part of [The browser client](/sdks/stripe-js).

Nothing on the `Stripe` object rejects. Every failure is `{ error: { type, code?, message?, param? } }`.

Every credential failure (unknown publishable key, wrong `client_secret`, another merchant's key, unknown intent) is the **same** `resource_missing` 404, byte for byte.

Three codes are the client's own: `polling_timeout`, `redirect_unavailable` (a redirect with no `window`) and `unexpected_response`. `api_connection_error` with no code means the request never landed.

No message it builds contains a `client_secret` or publishable key, and there is no `console` call in its shipping source.

`loadStripe` and `initEmbeddedCheckout` are the two that _do_ reject, on integration mistakes visible at first page load.

More: [refused secrets](/sdks/stripe-js-secrets).
