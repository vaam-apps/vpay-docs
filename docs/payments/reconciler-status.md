---
title: Reconciler worker status
description: What is built and proven for the queue, the ladder and the drain.
status: partial
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-reconciler
---

# Reconciler worker status

Part of [Reconciler](/payments/reconciler).

- **Durable queue, claim, leases.** <Status s="built" /> `two_workers_claiming_together_never_take_the_same_job`; lease reaping at boot and on its timer.
- **Poll ladder and 24-hour escalation.** <Status s="partial" /> Real Postgres and a WireMock rail. Notch Pay's sandbox run (2026-10-21) watched 15 minutes of the ladder, not the escalation.
- **Immediate escalation of `NeedsReconciliation`.** <Status s="partial" /> Four cases in `worker_recovery.rs`, WireMock's Notch Pay and a real Postgres. No real charge reached `unresolved` this way.
- **Graceful drain under SIGTERM.** <Status s="partial" /> Both arms in `worker_kill9.rs`; MTN only, rail and receiver WireMock.
- **`prompt_ttl_seconds` and `prompt_expired_at`.** <Status s="not-built" /> No column, key or event.
- **Refund polling.** <Status s="not-built" /> No refund status read on the port.
- **Contradiction alert call sites.** <Status s="unproven" /> Wired; no test reaches them.
- **Operator runbooks.** <Status s="unproven" /> Queries run against a migrated database, never followed on a running deployment.

Record: [the reconciler flow](vpay:docs/flows/reconciler.md#status), [Operator runbooks](/operate/runbooks).
