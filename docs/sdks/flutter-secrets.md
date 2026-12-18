---
title: "Flutter checkout plugin: a malformed secret"
description: How BrowserClient refuses a malformed secret before any request.
status: built
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# A malformed secret is refused

Part of [Credentials on the device](/sdks/flutter-credentials).

`BrowserClient` refuses a malformed secret before any request. It takes the id out of a `pi_…_secret_…` or `cs_…_secret_…` and needs that prefix, something after it, and something after `_secret_`.

A secret that fails (empty, `..`, `.`, `%2e%2e`, a bare prefix, an empty id, another object's prefix) comes back as a `VpayError` of type `invalid_request_error` with `param: 'clientSecret'`. It is not a throw, and nothing is sent.

That check is the only thing keeping a dot segment out of a `/v1/browser` path, because `Uri.encodeComponent` leaves dots alone and `Uri.parse` resolves them. An id that passes it but carries `/../` stays one `%2F`-escaped segment.

Four tests pin this on the three client methods that build a path, with a `MockClient` that records every request. They run by hand with the rest of the suite, because no CI job runs Flutter.
