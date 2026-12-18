---
title: Wait for the result
description: A confirm returns processing. Wait for the webhook or poll, and read what a refusal leaves behind.
status: partial
sources:
  - sdks/nodejs/README.md
  - sdks/rust/src/resources.rs
  - docs/api/README.md
skills:
  - vpay-payments
  - vpay-sdks
---

# Wait for the result

Part of [Accept a mobile money payment](/payments/accept-mobile-money).

::: warning Processing is not paid.
A confirm returns `processing`, and the final answer can take minutes or hours. Wait for the `payment_intent.succeeded` webhook or poll `retrieve`. A callback never carries a status.
:::

![The five PaymentIntent statuses. requires_payment_method leads to processing, then succeeded. requires_action is for redirect rails only. canceled happens before the rail has the request.](/images/payment-intent-states.svg){.diagram}

If the rail refuses, the intent stays at `requires_payment_method` with `last_payment_error` set. Create a new PaymentIntent to retry. An intent has one charge, forever.
