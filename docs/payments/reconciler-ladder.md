---
title: The poll ladder
description: Delays from 10 seconds to 15 minutes, all timed by Postgres' clock.
status: partial
sources:
  - docs/adr/0026-the-database-clock-schedules-jobs.md
skills:
  - vpay-reconciler
---

# The poll ladder

Part of [Reconciler](/payments/reconciler). `vpay_worker::poll_delay(attempt)`, tested for monotonicity:

- Attempts 0 to 5: 10s, 20s, 30s, 45s, 60s, 90s.
- Attempts 6 to 19: 120s.
- Attempt 20 on: 15 min, out to 24 hours.

A rung is one `UPDATE jobs SET run_at = now() + delay`. The queue adds at most the one-second idle sleep: on the shipping loop the last of a backlog of eight was claimed 1.028 s after it committed, at worst.

**One clock decides when a job is due: Postgres'.** The rungs always were. Since [ADR-0026](vpay:docs/adr/0026-the-database-clock-schedules-jobs.md) a job's _first_ `run_at` is too: the confirm's poll, the backstop's re-enqueues, a resubmission, every webhook delivery job, the singletons a worker seeds at boot and the callback route's enqueue all pass a delay, and the statement computes `now() + delay`. Before, each stamped its own host's clock while the claim judged with the database's, so a skewed host ran jobs early or late. The queue-age gauge is subtracted in SQL for the same reason. No rung, interval or ordering changed.
