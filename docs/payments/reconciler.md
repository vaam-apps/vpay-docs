---
title: Reconciler
description: A worker asks the rail on a schedule until it answers or a person must step in.
status: partial
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-reconciler
---

# Reconciler

Payer prompts expire and callbacks may never arrive, so vpay does not wait to be told. A worker, `vpay-server worker` (the API binary with a different subcommand), asks the rail on a schedule until it gives a terminal answer or a human has to step in. Agents load [vpay-reconciler](skill:vpay-reconciler).

- [The job queue](/payments/reconciler-queue)
- [The poll ladder](/payments/reconciler-ladder) and [answers it cannot read](/payments/reconciler-answers), [answers only a person can settle](/payments/reconciler-needs-reconciliation)
- [Leases and crash recovery](/payments/reconciler-leases)
- [SIGTERM and the drain](/payments/reconciler-drain)
- [Timers assert nothing](/payments/reconciler-timers), [the unbuilt prompt expiry](/payments/reconciler-prompt-expiry)
- [What the worker does not do](/payments/reconciler-limits)
- Callbacks: [hints](/payments/reconciler-callbacks), [signatures](/payments/reconciler-callbacks-verify), [verdicts](/payments/reconciler-callbacks-verdicts), [registration](/payments/reconciler-callbacks-register), [Notch Pay's default](/payments/reconciler-callbacks-default), [open questions](/payments/reconciler-callbacks-open)
- Status: [the worker](/payments/reconciler-status), [callbacks](/payments/reconciler-status-callbacks)
