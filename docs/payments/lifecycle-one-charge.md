---
title: One charge per intent
description: The unique index is deliberately not partial, so a retry is a new intent.
status: built
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# One charge per intent, forever

Part of [Payment lifecycle](/payments/lifecycle).

```sql
CREATE UNIQUE INDEX one_charge_per_intent ON charges (payment_intent_id);
```

The index is deliberately **not** partial. Scoping it to live charges would let a second charge be inserted the moment the first moved to `failed`, and a `failed` charge can be one vpay recorded before the rail's answer was final.

**So a retry means a new PaymentIntent.** This is the one place vpay's API is noticeably less convenient than Stripe's, on purpose.
