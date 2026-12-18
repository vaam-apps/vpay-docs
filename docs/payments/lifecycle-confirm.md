---
title: What confirm can answer
description: The four outcomes of a confirm and what each moved.
status: partial
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# What confirm can answer

Part of [Payment lifecycle](/payments/lifecycle).

- **Push rail accepts.** `200`, `processing`, `next_action: null`. The charge is `submitted`.
- **Redirect rail accepts.** `200`, `requires_action`, `next_action.redirect_to_url`. The charge is `submitted` with the rail's token and URL, committed before the response.
- **Rail declines.** `409 charge_declined`. The charge is `failed` with a `failure_code`. The intent stays `requires_payment_method` with `last_payment_error`. One `payment_intent.payment_failed` is emitted.
- **Transport error, malformed answer, misconfiguration, or an answer only a person can settle.** An error such as `502 provider_unavailable` or `502 charge_needs_reconciliation`. **Nothing moves**: the charge stays `submitting`, because vpay does not know what the rail did, and the worker takes it from there.
