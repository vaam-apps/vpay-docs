---
title: The order on an accepted and a declined submit
description: Accepted records the row first; declined fails the charge first.
status: partial
sources:
  - docs/reference/vpay-api/confirm-path.md

skills:
  - vpay-reconciler
---

# The order on an accepted and a declined submit

Part of [Push rails (MTN MoMo): persist the reference before submit](/payments/crash-safety-push).

Step 5 has two orders, chosen by the answer. An **accepted** submit records the row first, so a crash is kill point 3: an answered row beside a `submitting` charge, which the worker reads as "the rail took it" and advances.

A **declined** submit does the opposite: vpay fails the charge first (charge `failed`, intent back to `requires_payment_method` with the reason, one `payment_intent.payment_failed`, one transaction), then records the row answered ([`finish_confirm`](vpay:backends/crates/vpay-api/src/v1/payment_intents.rs)). Recorded first, a crash or refused settlement would leave an answered row beside a `submitting` charge, and the worker would advance a charge the rail refused.

More: [the refused settlement and the retry rule](/payments/crash-safety-job).
