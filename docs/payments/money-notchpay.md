---
title: Notch Pay amounts
description: The Notch Pay adapter sends integer XAF and refuses a short collection.
status: partial
sources:
  - backends/crates/vpay-adapter-notchpay/src/mapping.rs
skills:
  - vpay-payments
---

# Notch Pay amounts

Part of [Money](/payments/money). [Notch Pay](/rails/notchpay), added in v0.9.0, takes an integer `amount`. Its adapter sends the stored minor units and refuses a charge in any currency other than XAF, whose exponent is 0.

It checks the amount on the way back too. A status read of `complete` is a success only if the amount, the `amounts.total` Notch Pay says it collected, and the currency are all the charge's. Otherwise the read is refused and never settles the charge.

Notch Pay's sandbox read one test payment of 230 XAF as `complete` with a short `amounts.total`. The adapter refused each such read, and the charge was still `pending` 15 minutes later ([`mapping.rs`](vpay:backends/crates/vpay-adapter-notchpay/src/mapping.rs)).

Since v0.11.0 the refusal is `NeedsReconciliation`, not `Malformed`. An amount does not change on a second read, so the worker makes the charge `unresolved` for an operator on the first such read instead of retrying for 24 hours ([reconciler](/payments/reconciler)).
