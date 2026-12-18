---
title: A charge that lost its pay_token
description: Orange will not answer for an order_id alone, so it goes to a person.
status: unproven
sources:
  - docs/reference/rails.md

skills:
  - vpay-orange-money
---

# A charge that lost its pay_token

Part of [Things worth knowing about the Orange calls](/rails/orange-money-calls-notes).

- **A charge that lost its `pay_token` goes to a person.** Orange will not answer for an `order_id` alone, and the rail may hold a payment for the charge, so the read refuses before any request with `ProviderError::NeedsReconciliation`, never `NotFound`. Since v0.11.0 the worker makes such a charge `unresolved` at once, alerting, and keeps polling hourly ([reconciler](/payments/reconciler)). It was `ProviderError::Config` before, which also dead-lettered the poll job, so the charge never reached `unresolved`.
