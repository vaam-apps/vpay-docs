---
title: A Stripe-shaped API, and where it breaks
description: Three places the Stripe comparison fails.
status: built
sources:
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
skills:
  - vpay
---

# A Stripe-shaped API, and where it breaks

Part of [What is vpay](/guide/what-is-vpay). Object model, idempotency semantics and webhook signature are copied from Stripe on purpose. The comparison breaks in three places.

1. **Authentication.** Every call is a signed message, not an API key: see [signed `/v1`](/guide/what-is-vpay-signed).
2. **Idempotency is required.** Every `POST` carries an `Idempotency-Key`. Stripe makes it optional.
3. **A retry is a new PaymentIntent.** An intent has one charge, ever ([One charge per intent](/guide/concepts-payment-intent#one-charge-per-intent)).
