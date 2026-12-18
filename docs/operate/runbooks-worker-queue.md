---
title: "Runbooks: worker queue"
description: A dead-lettered job, a stranded lease, or a rail contradicting a settled charge.
status: partial
sources:
  - docs/runbooks/worker-queue.md
skills:
  - vpay-ops
---

# Worker queue {#worker-queue}

Part of [Runbooks: incidents](/operate/runbooks-incidents). **When:** a dead-lettered job, a stranded lease, an `unresolved` escalation, or a rail contradicting a settled charge.

- All worker work is a row in `jobs`. A dead letter is parked at `run_at = 'infinity'`; fix what `last_error` names, then re-arm it with the guarded `UPDATE` the runbook gives. Never delete a parked `poll_charge` row.
- Stranded leases are reaped automatically by any running worker; free them by hand only when no worker runs.
- A rail contradicting a settled charge is logged and **not acted on**: a charge settles once. Reconcile by hand; never `UPDATE charges SET state`.
- The throughput knob is `--worker-concurrency` up to 5, then more replicas.

_Evidence:_ its SQL ran against a fully migrated database, and the states it looks for are produced by the worker's integration suite. [docs/runbooks/worker-queue.md](vpay:docs/runbooks/worker-queue.md)
