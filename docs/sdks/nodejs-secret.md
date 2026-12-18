---
title: "Node.js SDK: the client_secret"
description: Where the client_secret is returned, and how not to log it.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# The `client_secret`

Part of [Node.js SDK](/sdks/nodejs).

`create()` and `retrieve()` return the intent's `client_secret`: the payer credential you hand to [the browser client](/sdks/stripe). It is absent from list items and webhook bodies.

Do not log it. On a `PaymentIntent`, `console.log(intent)` prints it (a dated gap); a `CheckoutSession` redacts its own secret from `util.inspect`.
