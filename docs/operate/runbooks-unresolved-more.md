---
title: "Runbooks: unresolved charges, the timeline"
description: Reading status_code, and reconciling with the rail.
status: partial
sources:
  - docs/runbooks/unresolved-charges.md
skills:
  - vpay-ops
---

# Reading the timeline

Part of [Unresolved charges](/operate/runbooks-unresolved).

- On a `submit` row, `status_code IS NULL` means the outcome is unknown; on a push rail that is the genuinely ambiguous case. `status_code = 0` is a sentinel for "answered, no HTTP status": an accepted submit, a decline, or, on a `query_status` row only, a status read the rail answered, including one the adapter refused to act on. A `submitting` charge beside a `0` submit row is not a declined charge: recovery reads it as "the rail accepted it".
- Query the rail directly by reference, then reconcile against its settlement statement. There is no annotation field to record the finding in.
- On Notch Pay, find the payment in its dashboard by its `trx.…` reference (`provider_ref_extra.notchpay_reference`) when the charge holds one, and by amount, payer number and time when it does not.
- Never force a charge terminal because it is old, and never create a replacement charge on the same intent.

[docs/runbooks/unresolved-charges.md](vpay:docs/runbooks/unresolved-charges.md) · background: [The reconciler](/payments/reconciler)
