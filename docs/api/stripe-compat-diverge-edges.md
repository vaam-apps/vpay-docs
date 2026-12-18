---
title: "Stripe compatibility: credentials, versions and limits"
description: Divergences in API keys, versions, 405 and 413, checkout and Rust.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Credentials, versions and limits

Part of [Every divergence](/api/stripe-compat-diverge).

<!-- prettier-ignore -->
| Area | vpay's behaviour |
| --- | --- |
| API keys, `stripeAccount`, Connect | none exist; `Stripe-Account`, `Stripe-Version`, `Stripe-Context` and `X-Stripe-Client-*` are neither signed nor read |
| API version | none advertised or echoed; `lastResponse.apiVersion` is `undefined` and pinning `apiVersion` does nothing |
| `405` | not Stripe's envelope: a method `/v1` has no operation for is refused by the client before anything is signed or sent, as a `404` `StripeInvalidRequestError`, `code: "unknown_operation"`, with no `requestId` |
| `413` | a body past 64 KiB is the server's sealed `413` in cratestack's own shape, re-presented by the client as a `StripeAPIError` with `statusCode: 413`, `code: "request_too_large"` and the server's `requestId` |
| Checkout | vpay's `checkout.session` is its own (no `line_items`, `mode` or `amount_total`); the compat suite makes no claim about it |
| Rust | no `async-stripe` twin; Rust merchants use `vpay-sdk` |
