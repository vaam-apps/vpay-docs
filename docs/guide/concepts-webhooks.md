---
title: Idempotency keys and webhooks
description: Every POST needs an Idempotency-Key, and events are real Stripe types delivered at least once.
status: partial
sources:
  - docs/flows/webhooks.md
skills:
  - vpay-payments
---

# Idempotency keys and webhooks

## Idempotency keys

Every `POST` on `/v1` **requires** an `Idempotency-Key`, stricter than Stripe, where it is optional. The key is scoped to the merchant and kept for 24 hours. A replayed key returns the same object and writes no second row. Both merchant SDKs always send one. Full page: [The merchant API](/api/).

## Events and webhooks

vpay emits **only real Stripe event types**, such as `payment_intent.succeeded` and `payment_intent.payment_failed`. A custom type would be dropped by merchants using `stripe-node`'s typed union.

- Deliveries are signed with Stripe's scheme in a `Vpay-Signature` header.
- A **two-step outbox** writes the event in the same transaction as the state change. A separate fan-out step creates one delivery per endpoint.
- Delivery is **at least once, in no guaranteed order**. Receivers must dedupe by `event.id`.

::: warning Never reached a merchant
No delivery to a merchant endpoint outside the repository is on record. Every receiver on record is a container on a compose network.
:::

Status: <Status s="partial" /> Idempotency keys are required and stored for 24 hours. Webhooks are signed and delivered through the outbox, to compose-network receivers only. Full page: [Webhooks](/api/webhooks).
