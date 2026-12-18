---
title: A redirect intent settles from requires_action
description: There is no requires_action to processing step.
status: built
sources:
  - backends/crates/vpay-db/src/payment_intents.rs
skills:
  - vpay-payments
---

# A redirect intent settles from `requires_action`

Part of [PaymentIntent states](/payments/lifecycle-states). There is no `requires_action → processing` step. vpay's [payment lifecycle flow](vpay:docs/flows/payment-lifecycle.md#states) drew one until v0.5.0, which corrected the diagram to match the code.

The settlement guard accepts an intent in `processing`, `requires_action` **or** `requires_payment_method` (`SETTLEABLE_STATUSES` in `vpay_db::payment_intents`).

- A redirect charge's intent stays in `requires_action` until the worker settles it.
- A settlement can land on an intent still in `requires_payment_method` when a confirm crashed before moving it ([crash safety](/payments/crash-safety)).
- A redirect submit whose response is lost never reaches `requires_action`: the charge stays `submitting` and the intent stays `requires_payment_method`.
