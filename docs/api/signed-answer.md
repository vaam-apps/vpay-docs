---
title: "Signed requests: what an answer binds"
description: The fields an answer signature covers.
status: built
sources:
  - docs/flows/signed-transport.md
  - docs/reference/vpay-api/envelope.md
skills:
  - vpay-merchant-api
---

# An answer

Part of [What a signature binds](/api/signed-binding).

An answer's signature covers the **request it answers** (a digest of the request's COSE bytes), the **status**, the payload type and the `Idempotency-Key`.

A sealed `404` cannot be replayed as the answer to another request, and a sealed `200` cannot be delivered with a `500` status.

`Authorization`, `Stripe-Version`, `User-Agent` and every other header are neither bound nor read by the layer.
