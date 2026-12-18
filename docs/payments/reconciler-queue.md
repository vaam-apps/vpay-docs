---
title: The job queue
description: Every worker action is a row in the jobs table, claimed under concurrency.
status: built
sources:
  - docs/reference/vpay-worker.md
skills:
  - vpay-reconciler
---

# The job queue

Part of [Reconciler](/payments/reconciler). Everything the worker does is a row in `jobs`. A job's `dedupe_key` names its work: `poll:<charge_id>`, `resubmit:<charge_id>`, `sweep:expired`, `scan:live`, `ensure:callbacks`.

The loop claims one row, runs the handler, then finishes (deletes the row), reschedules (`run_at = now() + delay`) or parks it (`run_at = infinity`, reason in `last_error`). With no job it sleeps `IDLE_SLEEP`, 1 s.

- **Claiming is safe under concurrency.** `UPDATE … WHERE id = (SELECT … FOR UPDATE SKIP LOCKED LIMIT 1)`, leased on `locked_by`. Two workers never take the same job.
- **Every write that ends a lease is guarded on `locked_by`.** A worker whose lease was reaped discards its answer. Non-zero `lost` on the gauge means a handler outran the five-minute lease.
- **The loop owns the row.** A handler returns an `Outcome` and cannot delete or park its own row. A handler may commit a settlement and fail before the `jobs` write, so every handler is a compare-and-swap: re-running matches no rows and answers "done".
- **The poll job is born with the charge**, in the same transaction, so every kill point in [crash safety](/payments/crash-safety) leaves work behind. `scan:live`, every ten minutes, backstops charges nothing touched for ten minutes; a healthy deployment finds none. The queue also carries [webhooks](/api/webhooks).
