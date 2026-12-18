---
title: An answer only a person can settle
description: NeedsReconciliation escalates a charge to unresolved on the first read that gets it.
status: partial
sources:
  - docs/status/verification/2026-10-23-needs-reconciliation.md

skills:
  - vpay-reconciler
---

# An answer only a person can settle

Part of [Answers the adapter cannot read](/payments/reconciler-answers).

**An answer only a person can settle is escalated at once.** Since v0.11.0 ([vaam-apps/vpay#313](https://github.com/vaam-apps/vpay/issues/313)) an adapter that has read the rail perfectly, and knows asking again cannot change the answer, raises `ProviderError::NeedsReconciliation`. The worker moves the charge to `unresolved` on the **first** poll or resubmit that gets it, at any age, and alerts.

Only `notchpay` raises it:

- for a `complete` whose sum is not the charge's (the short collection its sandbox produced);
- for an initialize `409` on a charge whose payer may have been prompted;
- for a charge with no `trx.…` to read by.

These were `Malformed` and rode the ladder quietly for 24 hours. The read is recorded with `error_kind` `charge_needs_reconciliation`.
