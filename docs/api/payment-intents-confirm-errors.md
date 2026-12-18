---
title: "Confirm a PaymentIntent: returns and errors"
description: What POST /v1/payment_intents/{id}/confirm returns, and the errors it answers with.
status: partial
sources:
  - docs/api/README.md
  - sdks/nodejs/README.md
  - sdks/rust/src/resources.rs
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Confirm a PaymentIntent: returns and errors

Part of [Confirm a PaymentIntent](/api/payment-intents-confirm).

## Returns

The PaymentIntent. If the rail declines, `status` stays `requires_payment_method` and `last_payment_error` says why.

## Errors

| Status | Meaning                                                                                                        |
| ------ | -------------------------------------------------------------------------------------------------------------- |
| `400`  | A rail the intent's currency does not allow, a bad `return_url`, or a refused parameter. No charge exists yet. |
| `404`  | No such intent for this merchant. A foreign intent answers the same way.                                       |
| `409`  | `charge_declined`, or the intent's status or its charge forbids a confirm.                                     |
| `502`  | `provider_unavailable`. Retry under the same `Idempotency-Key`.                                                |
