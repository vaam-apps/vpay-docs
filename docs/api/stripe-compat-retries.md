---
title: "Stripe compatibility: the retry advisory"
description: The stripe-should-retry header, and the 502 that stripe-node re-POSTs.
status: built
sources:
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
---

# The retry advisory

Part of [Which error class you catch](/api/stripe-compat-errors).

vpay sets `stripe-should-retry` on every error it renders: `false` on a `409` (which stripe-node would otherwise retry unconditionally) and `true` on an in-flight idempotency key (which it would otherwise never retry). A replayed response carries the advisory the original did.

::: warning A 502 from the rail is re-POSTed
stripe-node retries a `502` unconditionally, under the same `Idempotency-Key`. The retry meets vpay's one-charge-per-intent rule and comes back as a `409`. That is the predicted consequence of the headers. **No test observes it**, because the compose stack's WireMock rails cannot be steered into a transport failure from outside.
:::
