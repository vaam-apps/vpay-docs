---
title: The rules behind the transitions
description: What may move an intent, and what may not.
status: built
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# The rules behind the transitions

Part of [PaymentIntent states](/payments/lifecycle-states).

- **`requires_action` is redirect-only.** It carries Stripe's `next_action.redirect_to_url` shape. A push rail never enters it: nothing needs a browser while a payer types a PIN.
- **`processing` leaves only on a terminal answer from the rail.** Timers fire but assert nothing. A payment pending at minute 15 may succeed at hour 30; pretending otherwise double-charges. See [the reconciler](/payments/reconciler).
- **Only a rail-reported failure fails a payment.** The intent returns to `requires_payment_method` with `last_payment_error`. That is terminal in practice, because the intent never has a second charge.
- **`canceled` is reachable only from `requires_payment_method`.** Once a rail has the request it cannot be recalled. Cancel also refuses an intent with a live charge.
- **Refunds do not change intent status.** A refund is a separate object.
