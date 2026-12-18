---
title: SIGTERM and the drain
description: A stopping worker finishes its jobs; a timed-out drain hands leases back.
status: partial
sources:
  - docs/reference/vpay-worker.md
skills:
  - vpay-reconciler
---

# SIGTERM and the drain

Part of [Reconciler](/payments/reconciler). A `SIGTERM` is different from a `kill -9`. On shutdown the worker stops **claiming** and each task finishes its job. The grace clock (`--shutdown-grace-seconds`) starts when the signal arrives.

![The drain on SIGTERM](/images/payments-worker-drain.svg){.diagram}

- If in-flight jobs finish within the grace period: `Drain::Clean`, exit 0.
- If not: tasks are aborted, `Jobs::release_all` hands the leases back, `Drain::TimedOut`, exit 1, and another worker claims the job at once.

Both arms are exercised under a real signal to the shipping binary:

- **Clean drain.** A worker signalled while its webhook POST is inside the merchant's receiver finishes the delivery and exits `0`. The receiver sees **one** signed POST.
- **Timed-out drain.** With the grace below the receiver's delay, the worker exits `1`, logs `released=1` and leaves the job unleased for a restarted worker. The merchant is told **twice**: a timed-out drain is at-least-once at the receiver, so consumers must dedupe on the event id. The money is unaffected.
