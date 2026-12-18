---
title: "Idempotency: declines and reconciliation"
description: What charge_needs_reconciliation and charge_declined mean for a retry.
status: partial
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Declines and reconciliation

Part of [Idempotency-Key](/api/idempotency).

## `charge_needs_reconciliation`

Since v0.11.0 a `502` can carry the code `charge_needs_reconciliation`: the rail answered, and only a person can settle what it said.

Handle it as the `502` in [a confirm that timed out](/api/idempotency-retry). The charge stays live, the worker escalates it to `unresolved` for an operator, and the intent stays where it is until a terminal answer arrives ([reconciler](/payments/reconciler)).

Only the Notch Pay and Orange adapters raise it, and no test drives it through a confirm end to end.

## A rail that declines

A rail that answers and declines is a different case from one that does not answer. `confirm` then returns `409` `charge_declined`.

- The charge is `failed`.
- The intent stays in `requires_payment_method` carrying the reason.
- One `payment_intent.payment_failed` event is emitted.

At <Release /> a confirm settles the decline first and records the attempt second. Once the decline is settled, a failure to record the attempt is logged and you still get the `409`.

When the worker resubmits a charge the rail has no record of and the rail declines it, the worker fails the charge the same way.

A retry after a decline is a new PaymentIntent.
