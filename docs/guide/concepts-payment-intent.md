---
title: PaymentIntent and Charge
description: The merchant-facing object, its single charge, and why a retry is a new intent.
status: built
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# PaymentIntent and Charge

A **PaymentIntent** follows Stripe's shape. It is created in `requires_payment_method`, then confirmed. It ends in `succeeded`, in `canceled`, or back in `requires_payment_method` with a `last_payment_error`. A **Charge** is the single attempt at a rail that a confirm creates.

![The five PaymentIntent statuses.](/images/payment-intent-states.svg){.diagram}

- `confirm` always submits.
- `requires_action` happens only on redirect rails. A redirect intent settles or fails straight from it, without passing through `processing`.
- Neither state ends until the rail gives a terminal answer. Timers fire, but they never decide the outcome.
- `canceled` is reachable only before a rail has the request.

## One charge per intent

```sql
CREATE UNIQUE INDEX one_charge_per_intent ON charges (payment_intent_id);
```

This is a plain unique index, not a partial one. If it covered only live states, a charge that moved to `failed` would stop counting and a second charge could be inserted, possibly before the rail's answer was final. A failed intent stays failed, so **a retry means a new PaymentIntent**. This is the one place vpay differs from Stripe's ergonomics.

Status: <Status s="built" /> The index is proven against a real Postgres. Full page: [Payment lifecycle](/payments/lifecycle).
