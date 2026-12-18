---
title: NeedsReconciliation at the port
description: The port's seventh error variant, since v0.11.0.
status: partial
sources:
  - docs/adr/0011-error-modelling.md
skills:
  - vpay-provider-adapters
---

# NeedsReconciliation at the port

Part of [What can go wrong](/rails/provider-port-problems). Since v0.11.0 an answer only a person can settle is its own error, `ProviderError::NeedsReconciliation`, the port's seventh variant ([ADR-0011](vpay:docs/adr/0011-error-modelling.md)'s 2026-10-23 amendment). It is a `Rail` error with the code `charge_needs_reconciliation` and severity `error`. The worker escalates the charge to `unresolved` on the first one ([reconciler](/payments/reconciler)).

- `notchpay` raises it for a `complete` whose sum is not the charge's, for a duplicate whose payer may have been prompted, and for a charge with no `trx.…`.
- `orange_money` raises it for a charge with no `pay_token`.
- `Malformed` keeps the other meaning, an answer the adapter could not read, and stays on the poll ladder.
