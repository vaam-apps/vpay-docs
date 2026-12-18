---
title: "Signed requests: one call"
description: The path of one signed /v1 call through the EnvelopeLayer.
status: built
sources:
  - docs/flows/signed-transport.md
  - docs/reference/vpay-api/envelope.md
skills:
  - vpay-merchant-api
---

# One call

Part of [Signed requests](/api/signed-requests).

This is cratestack's signed transport (`cratestack-axum`'s `EnvelopeLayer`, `cratestack-cose` and cratestack's Rust client). vpay chooses what a signature binds, which keys are trusted and where the replay cache lives. The decision is [ADR-0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md); the mechanism is vpay's [signed transport flow](vpay:docs/flows/signed-transport.md).

![One signed call: the SDK seals, the EnvelopeLayer verifies and claims the nonce, the handler answers, the answer is sealed](/images/api-signed-call.svg){.diagram}

The body is a COSE message in both directions, even for a `GET`. What is inside the seal is still Stripe-shaped: form-encoded fields in, JSON out.

A sealed `GET` carries a body, which `fetch` forbids, so the Node SDK sends on `node:http(s)`. A browser cannot host the merchant SDK, which was never a goal.

`curl` cannot make a call at all. `sdks/nodejs/scripts/vpay-call.mjs` makes one signed call from a shell, and [`examples/merchant-curl`](vpay:examples/merchant-curl/README.md) uses it.

## A refusal

An unknown key, a disabled client, or a bad signature, audience, route, query or digest gets the same unsigned `401` for every cause. A replay gets it too. See [what a refusal looks like](/api/signed-refusals).
