---
title: "Stripe compatibility: a client_secret that is not vpay's"
description: How the client refuses a malformed client_secret before any request.
status: built
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# A `client_secret` that is not vpay's is refused before any request

Part of [Errors](/sdks/stripe-js-errors).

The client takes the object's id out of a `pi_…_secret_…` (an intent) or `cs_…_secret_…` (a session). It needs that prefix, something after it, and something after `_secret_`.

A secret that fails that (empty, `..`, `.`, `%2e%2e`, a bare `pi_`, another object's prefix) comes back as `{ error: { type: "invalid_request_error", param: "clientSecret" } }` and nothing is sent. `initEmbeddedCheckout` rejects with a `TypeError` and builds no frame.

That check is what keeps a dot segment out of every path the package builds: `encodeURIComponent` leaves dots alone, and the URL parser resolves them before the request leaves. An id that passes the check but carries `/../` stays one percent-encoded segment.

Tests drive sixteen such secrets through every method that builds a path and assert the stub saw no request. They do not run against a real browser or a running vpay.
