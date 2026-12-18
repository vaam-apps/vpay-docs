---
title: PaymentIntent states
description: The five statuses and the transitions between them.
status: built
sources:
  - backends/crates/vpay-core/src/state.rs
skills:
  - vpay-payments
---

# PaymentIntent states

Part of [Payment lifecycle](/payments/lifecycle). The enum `IntentStatus` in `vpay_core::state` has exactly five values: `requires_payment_method`, `requires_action`, `processing`, `succeeded`, `canceled`. There is no `requires_confirmation` (`confirm` always submits) and no `failed`.

![The five PaymentIntent statuses. requires_payment_method leads to processing, then succeeded. requires_action is for redirect rails only. canceled happens before the rail has the request.](/images/payment-intent-states.svg){.diagram}

Transitions, named as vpay's flow document names them:

- create: into `requires_payment_method`
- cancel: `requires_payment_method` to `canceled`
- confirm on a push rail: to `processing`
- confirm on a redirect rail: to `requires_action`
- rail says succeeded: `processing` or `requires_action` to `succeeded`
- rail says failed: back to `requires_payment_method` carrying `last_payment_error`. The flow document calls this `failed`, an alias, not a status.
- timers only: `processing` stays `processing`
- refund: `succeeded` stays `succeeded`

Rules: [what drives the transitions](/payments/lifecycle-rules).
