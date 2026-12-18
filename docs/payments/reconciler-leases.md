---
title: Leases and crash recovery
description: A killed worker's leases are reaped in three places.
status: built
sources:
  - docs/runbooks/worker-queue.md
skills:
  - vpay-reconciler
---

# Leases and crash recovery

Part of [Reconciler](/payments/reconciler). A killed worker leaves its jobs with `locked_at` set, and the claim matches only `locked_at IS NULL`. Leases older than `RecoveryPolicy::lease` (five minutes) are reaped in three places, on purpose:

- **At worker boot.** The dead worker may have held `sweep:expired`, the job that also reaps.
- **Every `lease / 2`**, on its own timer, so a strand is freed within roughly one lease.
- **Inside `sweep:expired`**, the hourly housekeeping sweep.

The charge behind a stranded job is then recovered by [the table in crash safety](/payments/crash-safety-recovery).
