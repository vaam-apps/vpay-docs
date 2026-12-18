---
title: "Stripe compatibility: how a refusal arrives"
description: How a coarse 401 or an unverified answer reaches stripe-node, and how retries work.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# A refusal reaches you as a Stripe error, once

Part of [Stripe SDK compatibility](/api/stripe-compat).

![stripe-node, the vpay httpClient and vpay /v1: seal on the way out, verify on the way back](/images/api-stripe-compat.svg){.diagram}

vpay's coarse unsigned `401` is not the Stripe envelope, and an answer sealed under a key you did not pin is not an answer at all. If the client rejected the promise, stripe-node would call it a connection error and retry it.

So the client returns a Stripe-shaped response with `stripe-should-retry: false` instead:

- `StripeAuthenticationError` with `code: "unsigned_response"` for the `401`;
- `StripeAPIError` with `code: "unverified_response"` for an answer that does not verify, or `"response_too_large"` past 8 MiB.

## Retries

A real transport failure still rejects and is retried up to `maxNetworkRetries`, each retry a freshly sealed message.

A `POST` keeps stripe-node's `Idempotency-Key`, so its retry is the same operation. A `DELETE` has none from stripe-node, so a repeat of one that had landed answers `404`. Set `maxNetworkRetries: 0` if that matters to you.
