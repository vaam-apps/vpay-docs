---
title: "Stripe compatibility: go deeper"
description: Pointers from the Stripe compatibility pages.
status: partial
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# Go deeper

Part of [Stripe SDK compatibility](/api/stripe-compat).

The change to the `httpClient` did not run the compat suite where it was written. The full record is [docs/flows/stripe-sdk-compat.md § Status](vpay:docs/flows/stripe-sdk-compat.md#status).

- [Using the official Stripe SDKs against vpay](vpay:docs/flows/stripe-sdk-compat.md)
- [The compat suite](vpay:sdks/stripe-compat/README.md)
- [The `httpClient`'s source](vpay:sdks/nodejs/src/stripe-http-client.ts)
- [A runnable stripe-node example](vpay:examples/merchant-stripe-node/README.md)
- [Signed requests](/api/signed-requests), and [ADR-0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md), whose decision 5 moved this adapter onto `httpClient`
- The Node SDK itself: [Node.js](/sdks/nodejs); all SDKs: [SDKs](/sdks/)
