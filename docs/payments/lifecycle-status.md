---
title: Payment lifecycle status in this release
description: What is built, what is proven against stubs, and what is not built.
status: partial
sources:
  - backends/crates/vpay-core/src/state.rs
skills:
  - vpay-payments
---

# Payment lifecycle status in this release

Part of [Payment lifecycle](/payments/lifecycle). Record: [lifecycle flow](vpay:docs/flows/payment-lifecycle.md#status).

- **Transition table (`next_status`).** <Status s="built" /> Proven exhaustive over every (status, verb) pair in `vpay_core::state`.
- **Create and cancel over HTTP.** <Status s="built" /> Integration tests. Cancel emits `payment_intent.canceled` in the same transaction.
- **Confirm reaching a rail.** <Status s="partial" /> WireMock; over seven MTN sandbox payments (2026-09-15); six Notch Pay sandbox payments (2026-10-21 and 22) on the one-call build.
- **Settlement by the worker.** <Status s="partial" /> `worker_e2e.rs` drives a real confirm through the real loop against a WireMock rail. It has also settled sandbox payments.
- **Orange redirect on a real rail.** <Status s="unproven" /> Orange has never been called.
- **`prompt_expired_at` and the `payment_intent.processing` milestone.** <Status s="not-built" />
- **`payment_method_details` (v0.14.0).** <Status s="partial" /> Tested on every confirm path against WireMock and a real Postgres, in CI only.
- **Partial `amount_received`.** <Status s="not-built" /> No rail settles part of an amount. Notch Pay's `incomplete` stays `Pending`.

See also [`vpay_core::state`](vpay:backends/crates/vpay-core/src/state.rs).
