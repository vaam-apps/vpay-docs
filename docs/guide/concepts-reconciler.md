---
title: The reconciler in brief
description: The worker drives every payment to a terminal state, or hands it to a person.
status: partial
sources:
  - docs/status/backend.md
  - docs/reference/vpay-worker.md
skills:
  - vpay-reconciler
---

# The reconciler in brief

Prompts expire and callbacks may never arrive, so the worker (`vpay-server worker`) drives every payment to a terminal state or hands it to a person. It polls each charge on a ladder: every 10 to 90 seconds at first, then every 120 seconds, then every 15 minutes out to 24 hours.

1. Confirm commits a `poll_charge` job.
2. A terminal answer settles the charge as `succeeded` or failed.
3. After 24 hours still pending, the charge is `unresolved`: polled hourly, with an alert.
4. Since v0.11.0 an answer only a person can settle makes it `unresolved` at once.
5. A late answer still settles an `unresolved` charge.

A late success, at minute 40 or hour 30, is normal: the intent stayed `processing`, then moves to `succeeded`.

A status read the adapter cannot parse is refused as `Malformed` and settles nothing. A read it understood and cannot accept, such as a Notch Pay `complete` for less than the charge, also settles nothing.

The design also expires a payer's prompt after `prompt_ttl_seconds` (default 900). **That half is not built**: no column, key or event exists at <Release />.

Status: <Status s="partial" /> Ladder, 24-hour escalation and immediate escalation are built and tested. Evidence is WireMock plus sandbox payments. Full page: [Reconciler](/payments/reconciler).
