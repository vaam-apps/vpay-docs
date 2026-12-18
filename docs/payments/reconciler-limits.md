---
title: What the worker does not do
description: No refund polling, no action on contradictions, and two rules for an incident.
status: partial
sources:
  - docs/runbooks/worker-queue.md
skills:
  - vpay-reconciler
---

# What the worker does not do

Part of [Reconciler](/payments/reconciler).

- **Refunds have no poll ladder.** The port has no refund status read, and nothing settles a `pending` refund, so every refund vpay creates stays `pending`. See [ledger](/payments/ledger).
- **Contradictions are logged, not acted on.** A rail reporting the opposite of a settled charge raises an alert and changes nothing. The classifier is unit-tested; no test reaches either call site.
- **Orange's `notif_token` is not checked** against the stored one. The callback route discards it.

## What can go wrong

The [worker-queue runbook](vpay:docs/runbooks/worker-queue.md) covers four failure shapes, with SQL to find each: a dead-lettered job, a stranded lease, a charge escalated to `unresolved`, and a rail contradicting a settled charge. Two rules:

- **Do not raise `--worker-concurrency` above 5.** A worker refuses a value above `vpay_db::MAX_CONNECTIONS / 2` at boot (exit 78). Scale with replicas.
- **Do not force an old charge terminal.** Age is not evidence. Reconcile against the rail's statement ([runbook](vpay:docs/runbooks/unresolved-charges.md)).
