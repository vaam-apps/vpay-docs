---
title: Two-step recovery
description: What the worker does for each evidence state on Notch Pay, including the 409.
status: partial
sources:
  - docs/status/verification/2026-10-23-two-step-submit.md
skills:
  - vpay-reconciler
---

# Two-step recovery

Part of [Two-step push rails](/payments/crash-safety-two-step). The worker's resubmit reads the same fact and hands it to the adapter:

- **No `submit` row, no `trx.…`.** Crashed before or during `prepare`; nobody prompted. **Resubmit**: `prepare`, commit, `submit`. A `409` here fails the charge cleanly.
- **No `submit` row, `trx.…` held.** Crashed after the commit; nobody prompted. **Resubmit** `submit` by the held reference, with no second `prepare`.
- **`submit` row, `status_code IS NULL`, `trx.…` held.** Prompt sent, answer lost. **Poll** by the held reference, as for every rail.
- **`submit` row, `status_code IS NULL`, no `trx.…`.** A one-call build's submit, from before v0.11.0. **Escalate** to `unresolved` for an operator: nothing to read by, and a second `prepare` is refused.

More: [the 409 and a lost prompt](/payments/crash-safety-two-step-lost).
