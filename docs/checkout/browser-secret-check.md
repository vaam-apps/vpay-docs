---
title: A client_secret that is not vpay's is refused
description: The package checks the prefix before a secret reaches a URL path.
status: partial
sources:
  - sdks/stripe-js
skills:
  - vpay-sdks
---

# A `client_secret` that is not vpay's is refused

Part of [what the package offers](/checkout/browser-package). Every id the package puts in a path comes out of a `pi_…_secret_…` or `cs_…_secret_…`, and the client requires that prefix, something after it, and something after `_secret_`. A secret that fails (empty, `..`, `.`, `%2e%2e`, a bare prefix) comes back as an `invalid_request_error` result with `param: "clientSecret"` and nothing is sent. `initEmbeddedCheckout` rejects and mounts no frame.

This matters because `encodeURIComponent` leaves dots alone and a URL parser resolves them, so `..` would otherwise address `/v1/browser/`. An id that passes the check but carries `/../` stays one percent-encoded segment, in the API routes and in the frame's `/e/{id}`. The tests assert this against a stub server and jsdom, not a real browser.
