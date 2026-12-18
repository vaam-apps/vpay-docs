---
title: The job, the clock and the retry rule
description: Why the job is committed with the charge, and why a retry reuses the reference.
status: partial
sources:
  - docs/adr/0026-the-database-clock-schedules-jobs.md
skills:
  - vpay-reconciler
---

# The job, the clock and the retry rule

Part of [Push rails](/payments/crash-safety-push).

If a declined submit's settlement is refused, the charge stays `submitting` and the row unanswered, as a crash before the answer leaves it. The worker resubmits into the same decline and fails the charge itself. If the row cannot be completed after the decline settled, confirm still answers `409 charge_declined`; the failure is logged and the row stays pending.

Every kill point leaves a committed charge **and** a job, because the job is committed in step 2's transaction. Enqueued beside step 5 instead, kill points 1 and 2, the recovery cases, would leave a charge nothing asks the rail about.

When the job becomes claimable is decided on **Postgres' clock**. Step 2 passes the poll's grace period as a delay and the statement computes `now() + grace` ([ADR-0026](vpay:docs/adr/0026-the-database-clock-schedules-jobs.md)), so an API host's clock cannot eat into or stretch the grace. No ordering or kill point changed with it.

[Notch Pay](/rails/notchpay) cannot be called this way, because it names the payment by its own reference: see [two-step rails](/payments/crash-safety-two-step).

More: [the retry rule](/payments/crash-safety-retry).
