---
title: Checkout session lifecycle
description: open, complete and expired, and the four things that move a session.
status: built
sources:
  - docs/flows/hosted-checkout.md
skills:
  - vpay-checkout
---

# Checkout session lifecycle

Part of [Hosted and embedded checkout](/checkout/hosted). A session is created `open`. It becomes `complete` on settlement with the intent succeeded, or `expired` on a terminal decline, a merchant expire, or the hourly sweep at the 24-hour horizon. Exactly four things move it, and a payer's browser is not one:

![Checkout session states: open, complete, expired](/images/checkout-session-states.svg){.diagram}

1. **The settlement transaction** flips the session in the _same commit_ as the intent: `complete` and `paid` on success, `expired` and `failed` on a terminal decline.
2. **`POST /v1/checkout/sessions/{id}/expire`**, the merchant abandoning it. `409` if a charge is live.
3. **The worker's hourly sweep** expires `open` sessions past `expires_at` with no live charge, and emits one `checkout.session.expired` event per session in the same transaction.
4. Nothing else.

Only the sweep emits an event: the settlement already emits `payment_intent.succeeded` or `payment_intent.payment_failed`, and a merchant who expired a session knows. One open session per intent is enforced by a partial unique index, not just a handler check.

More: [a closed session refuses the confirm](/checkout/hosted-lifecycle-confirm).
