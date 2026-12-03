---
title: "Runbooks: incidents"
description: The runbooks for incidents.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/callback-endpoints.md
  - docs/runbooks/checkout.md
  - docs/runbooks/demo.md
  - docs/runbooks/demo/what-it-proves.md
  - docs/runbooks/deploy-and-rollback.md
  - docs/runbooks/live-sandbox-test.md
  - docs/runbooks/migrations.md
  - docs/runbooks/notchpay-sandbox-test.md
  - docs/runbooks/provider-error-rate.md
  - docs/runbooks/release.md
  - docs/runbooks/restore-from-backup.md
  - docs/runbooks/rotate-rail-credentials.md
  - docs/runbooks/rotate-signing-key.md
  - docs/runbooks/unresolved-charges.md
  - docs/runbooks/webhook-delivery-failures.md
  - docs/runbooks/worker-queue.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - deploy/helm/vpay/ci/prometheusrule.test.yaml
skills:
  - vpay-ops
  - vpay-docs-status
  - vpay-troubleshooting
---

# Runbooks: incidents

Part of [Runbooks](/operate/runbooks).

## Incidents

### Unresolved charges

**When:** `VpayUnresolvedChargesRising` fires — a charge passed its 24-hour
escalation with no terminal answer from the rail, or, since v0.11.0, a rail
answered something only a person can settle and the charge was escalated at
once (`error_kind = 'charge_needs_reconciliation'` on its latest
`provider_requests` row; only Notch Pay and Orange raise it).

- The payment is **escalated, not lost**: it is still polled hourly and the
  intent stays `processing`. The question is whether the payer was debited.
- Read the `provider_requests` timeline, and read its `operation` column first:
  the same `error_kind` means different things on a `submit` row and on a
  `query_status` row. On a `submit` row, `status_code IS NULL` means the outcome
  is unknown — on a push rail that is the genuinely ambiguous case.
  `status_code = 0` is a sentinel for "answered, no HTTP status": an accepted
  submit, a decline, or — on a `query_status` row only — a status read the rail
  answered, including one the adapter refused to act on. A `submitting` charge
  beside a `0` submit row is not a declined charge: recovery reads it as "the
  rail accepted it".
- Query the rail directly by reference, then reconcile against its settlement
  statement. There is no annotation field to record the finding in.
- On Notch Pay, find the payment in its dashboard by its `trx.…` reference
  (`provider_ref_extra.notchpay_reference`) when the charge holds one, and by
  amount, payer number and time when it does not.
- Never force a charge terminal because it is old, and never create a
  replacement charge on the same intent.

[docs/runbooks/unresolved-charges.md](vpay:docs/runbooks/unresolved-charges.md)
· background: [The reconciler](/payments/reconciler)

### Provider error rate

**When:** `VpayProviderErrorRateHigh` — more than 5% of calls to one rail not
succeeding over 15 minutes (both numbers proposed).

- **Step 0 is splitting by `error_kind`**, because the rule counts every
  non-success — including ordinary declines, which on mobile money are a large
  normal share. Expect it to fire on a healthy system.
- `provider_unavailable` is the rail being down (see unresolved charges);
  `misconfigured` is your YAML or credentials; `provider_error` is the adapter
  seeing a rail error string it does not know.
- For `provider_error`, group by `charges.failure_raw`; a dominant new string is
  a mapping to add. Never widen an existing mapping to swallow it. A
  `provider_error` can also be an answer the adapter refused to act on: on a
  `query_status` row of `provider_requests` that reads `status_code = 0`, meaning
  the rail answered and vpay could not use it.
- `charge_needs_reconciliation` (since v0.11.0) is not a rate problem: it is one
  charge that only a person can settle, already escalated. Go to unresolved
  charges.

[docs/runbooks/provider-error-rate.md](vpay:docs/runbooks/provider-error-rate.md)
· background: [Failures](/payments/failures)

### Worker queue

**When:** a dead-lettered job, a stranded lease, an `unresolved` escalation, or
a rail contradicting a settled charge.

- All worker work is a row in `jobs`. A dead letter is parked at
  `run_at = 'infinity'`; fix what `last_error` names, then re-arm it with the
  guarded `UPDATE` the runbook gives. Never delete a parked `poll_charge` row.
- Stranded leases are reaped automatically by any running worker; free them by
  hand only when no worker runs.
- A rail contradicting a settled charge is logged and **not acted on** — a
  charge settles once. Reconcile by hand; never `UPDATE charges SET state`.
- The throughput knob is `--worker-concurrency` up to 5, then more replicas.

_Evidence:_ its SQL ran against a fully migrated database, and the states it
looks for are produced by the worker's integration suite.
[docs/runbooks/worker-queue.md](vpay:docs/runbooks/worker-queue.md)

### Callback endpoints

**When:** `VpayCallbackEndpointUnconfirmed` fires — for three hours, no pass of
the worker's `ensure_callbacks` job confirmed vpay's callback endpoint on a rail
that keeps it registered with the account (today only Notch Pay). New in
v0.11.0.

- **It never fires for a rail whose `register` is `off`**: the pass skips that
  rail and counts nothing. Since v0.12.0 that is Notch Pay's default, so on a
  deployment that leaves `register` unset the alert says nothing about Notch
  Pay at all, and the operator registers the endpoint in Notch Pay's dashboard.
  Set `register: check` to have it watch a hand-registered endpoint, which must
  then carry vpay's description.
- **It costs latency, not money.** Callbacks are hints: every charge still
  settles by polling, but nothing pulls the poll forward. It is a `warning`,
  never `critical`.
- Read the pass's log line, or run it read-only:
  `vpay-server callbacks ensure --check` prints one line per rail and exits
  non-zero for `missing`, `locked` or `failed`.
- `missing` under `register: check` means vpay may not create the endpoint: set
  `ensure`, or register it by hand with **vpay's description**, because Notch
  Pay lists every endpoint with `"url": null` and vpay recognises its endpoint
  by description only. On Notch Pay prefer the hand-made one: in the sandbox
  an endpoint created through the API, as `ensure` does, delivered nothing,
  while one registered in the dashboard delivered (2026-10-24). `drifted` means vpay's endpoint lacks one of the five payment events:
  delete it in Notch Pay's dashboard and let the next `ensure` pass create a
  correct one, because vpay never modifies or deletes an endpoint. `locked` for
  three hours means something holds the advisory lock `vpaycbk`.
- It cannot fire before a worker's second pass, an hour after it starts, and it
  does not see whether callbacks actually arrive.

_Evidence:_ written with the rule on 2026-10-23; the rule is tested by
`promtool` against synthetic series only, and the registration it watches has
never run against a real Notch Pay account.
[docs/runbooks/callback-endpoints.md](vpay:docs/runbooks/callback-endpoints.md)
· background: [Notch Pay](/rails/notchpay-callbacks#callbacks)

### Webhook delivery failures

**When:** a delivery reaches `exhausted`, a delivery job is dead-lettered, an
event was never fanned out, an endpoint has no secret, or you rotate
`MERCHANT_WEBHOOK_SECRET`.

- **vpay never tells a merchant a delivery failed** — no failure event, no
  email. Their fallback is polling `GET /v1/events`.
- Replay is two writes in one transaction (reset the row, re-enqueue the job);
  there is no replay endpoint or CLI.
- Rotation: add the new secret _beside_ the old (at most two), restart both
  workloads, move the receiver, remove the old one. Both SDK verifiers accept
  any matching `v1=`.
- Most "vpay is not sending webhooks" reports are the receiver: verify the raw
  bytes, check the clock, and answer inside the 10-second delivery deadline.

_Evidence:_ most of its SQL was executed, including the replay; no replayed
delivery has ever been seen reaching a receiver.
[docs/runbooks/webhook-delivery-failures.md](vpay:docs/runbooks/webhook-delivery-failures.md)
· background: [Webhooks](/api/webhooks)

### Migrations

**When:** a process exits 78 at boot with
`migration <n> was previously applied but has been modified`.

- A shipped migration file is never edited: sqlx hashes each file's whole bytes,
  comments included, and refuses a database whose recorded hash moved.
- The page repairs one known case (migration 0028, where only a comment changed)
  by writing the _current_ checksum into `_sqlx_migrations`. For any other
  version, do not copy it: check whether SQL changed first.
- Correct an applied migration with a new migration, never an edit.

_Evidence:_ its `UPDATE` is parsed out of the markdown and executed by the
integration suite; the `kubectl` steps have run nowhere.
[docs/runbooks/migrations.md](vpay:docs/runbooks/migrations.md)

### Restore from backup

**When:** data loss or corruption, and the quarterly drill ADR-0013 proposes.

- **No backup of any vpay database has ever been taken.** This page exists so
  the drill can run the first time there is one.
- Always restore into a scratch database; check that every ledger transaction
  balances and that `one_charge_per_intent` still holds before promoting it.
- Both modes migrate at boot, so pick and pin the image version _before_
  starting anything. Start the server before the worker: a restored
  `resubmit_charge` job can move money.
- The signing-key Secret is the second restore input — a key the restored
  database already retired is exit 78.

_Evidence:_ its SQL ran against a scratch Postgres with a deliberately torn
ledger transaction, which the check caught.
[docs/runbooks/restore-from-backup.md](vpay:docs/runbooks/restore-from-backup.md)
· background: [The ledger](/payments/ledger)
