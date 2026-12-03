---
title: Reconciler
description:
  The worker that drives every payment to a terminal state or to a human — its
  job loop, poll ladder, leases, crash recovery and graceful stop.
status: partial
sources:
  - docs/flows/reconciler.md
  - docs/runbooks/worker-queue.md
  - docs/runbooks/unresolved-charges.md
  - docs/reference/vpay-worker.md
  - backends/crates/vpay-api/src/provider_callback.rs
  - docs/flows/crash-safety.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/runbooks/callback-endpoints.md
  - docs/status/verification/2026-10-23-needs-reconciliation.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
skills:
  - vpay-reconciler
---

# Reconciler

Payer prompts expire. Callbacks may never arrive. So vpay does not wait to be
told how a payment ended: a worker process — `vpay-server worker`, the same
binary as the API run with a different subcommand — asks the rail, on a
schedule, until the rail gives a terminal answer or until a human has to step
in. This page explains the job queue that drives it, the poll ladder, the
24-hour escalation, and what keeps it correct when a worker dies or is stopped.

Agents working on this should load [vpay-reconciler](skill:vpay-reconciler).

This page continues on [Reconciler: timers and callbacks](/payments/reconciler-callbacks).

## The job queue

Everything the worker does is a row in the `jobs` table. A job's `dedupe_key`
names its work — `poll:<charge_id>`, `resubmit:<charge_id>`, `sweep:expired`,
`scan:live`, `ensure:callbacks` — and the same queue carries webhook fan-out and
delivery (see [webhooks](/api/webhooks)).

```mermaid
flowchart TD
    C["Jobs::claim - one row, FOR UPDATE SKIP LOCKED, attempts + 1"] --> E{"a job?"}
    E -->|"no"| I["sleep IDLE_SLEEP, 1 s"] --> C
    E -->|"yes"| H["handlers::handle - may call a rail, may commit"]
    H --> D{"Outcome, or JobError::decision"}
    D -->|"done"| F["finish - DELETE where id and locked_by"]
    D -->|"RetryAfter"| R["reschedule - run_at = now() + delay"]
    D -->|"DeadLetter"| P["park - run_at = infinity, reason in last_error"]
    F --> C
    R --> C
    P --> C
```

- **Claiming is safe under concurrency.** The claim is
  `UPDATE … WHERE id = (SELECT … FOR UPDATE SKIP LOCKED LIMIT 1)`, leased on
  `locked_by`, and two workers never take the same job.
- **Every write that ends a lease is guarded on `locked_by`.** A worker whose
  lease was reaped mid-run discards its answer instead of overwriting whoever
  holds the job now. The gauge line counts those as `lost`; any non-zero value
  means a handler outran the five-minute lease.
- **The loop owns the row; the handler does not.** A handler returns an
  `Outcome` and cannot delete or park its own row. Because a handler may commit
  a settlement and then fail before the `jobs` write, every handler is a
  compare-and-swap: re-running it matches no rows and answers "done".
- **The poll job is born with the charge**, in the same transaction, so every
  kill point in [crash safety](/payments/crash-safety) leaves work behind. The
  `scan:live` job runs every ten minutes and is only a backstop for charges
  nothing has touched for ten minutes; in a healthy deployment it finds none.

## The poll ladder

`vpay_worker::poll_delay(attempt)`, tested for monotonicity:

| Attempt | Delay                        |
| ------- | ---------------------------- |
| 0–5     | 10s, 20s, 30s, 45s, 60s, 90s |
| 6–19    | 120s                         |
| 20+     | 15 min, out to 24 hours      |

A rung is one `UPDATE jobs SET run_at = now() + delay`. The queue adds at most
the one-second idle sleep on top: measured on the shipping loop, the last of a
backlog of eight was claimed 1.028 s after it committed at worst.

**One clock decides when a job is due: Postgres'.** The rungs always were. Since
[ADR-0026](vpay:docs/adr/0026-the-database-clock-schedules-jobs.md), a job's
_first_ `run_at` is too: the confirm's poll, the backstop's re-enqueues, a
resubmission, every webhook delivery job, the singletons a worker seeds at boot
and the callback route's enqueue all pass a delay, and the statement computes
`now() + delay`. Before that, each stamped its own host's clock while the claim
judged it with the database's, so a skewed host made jobs run early or late. The
queue-age gauge is subtracted in SQL for the same reason. No rung, interval or
ordering changed.

**An answer the adapter could not read is retried, not failed.** If a status
query comes back with something the adapter cannot make sense of, such as a
garbled body or an undocumented status, it is `Malformed`: the poll rides the
ladder with a warning and no alert, because asking again may fix it, and the
charge reaches `unresolved` only at the 24-hour horizon. The attempt is
recorded in `provider_requests` as answered (`status_code` `0`, `error_kind`
`provider_error`), so an operator can tell it from a read the rail never
answered; see [the unresolved-charges runbook](vpay:docs/runbooks/unresolved-charges.md).

**An answer only a person can settle is escalated at once.** Since v0.11.0
([vaam-apps/vpay#313](https://github.com/vaam-apps/vpay/issues/313)), an adapter
that has read the rail perfectly and knows asking again cannot change the
answer says so with `ProviderError::NeedsReconciliation`. The worker then moves
the charge to `unresolved` on the **first** poll or resubmit that gets it, at
any age, and alerts. Only `notchpay` raises it: for a `complete` whose sum is
not the charge's (the short collection Notch Pay's sandbox produced), for an
initialize `409` on a charge whose payer may have been prompted, and for a
charge with no `trx.…` to read by. These were `Malformed` and rode the ladder
quietly for 24 hours before. The read is recorded with `error_kind`
`charge_needs_reconciliation`.

## Leases and crash recovery

A worker that is killed leaves its jobs with `locked_at` set, and the claim
matches only `locked_at IS NULL`. Leases older than `RecoveryPolicy::lease`
(five minutes) are reaped in three places, on purpose:

| Where                  | Why                                                                            |
| ---------------------- | ------------------------------------------------------------------------------ |
| At worker boot         | The dead worker may have been holding `sweep:expired`, the job that also reaps |
| Every `lease / 2`      | On its own timer, so a strand is freed within roughly one lease                |
| Inside `sweep:expired` | The hourly housekeeping sweep                                                  |

The charge behind a stranded job is then recovered by the table on
[crash safety](/payments/crash-safety#recovering-a-submitting-charge).

## SIGTERM and the drain

A `SIGTERM` is a different property from a `kill -9`. On shutdown the worker
stops **claiming**, and each task finishes the job it is on. The grace clock
(`--shutdown-grace-seconds`) starts when the signal arrives.

```mermaid
flowchart TD
    S["SIGTERM"] --> A["stop claiming new jobs"]
    A --> B{"in-flight jobs finish within the grace period?"}
    B -->|"yes"| C["Drain::Clean - exit 0"]
    B -->|"no"| D["abort tasks, Jobs::release_all hands leases back"]
    D --> E["Drain::TimedOut - exit 1"]
    E --> F["another worker claims the job at once"]
```

Both arms are exercised under a real signal to the shipping binary:

- **Clean drain.** A worker signalled while its webhook POST is inside the
  merchant's receiver finishes the delivery and exits `0`; the receiver sees
  **one** signed POST.
- **Timed-out drain.** With the grace below the receiver's delay, the worker
  exits `1`, logs `released=1`, and leaves the job unleased so a restarted
  worker finishes it. The merchant is told **twice** — a timed-out drain is
  at-least-once at the receiver, which is why webhook consumers must dedupe on
  the event id. The money is unaffected.

## What the worker does not do

- **Refunds have no poll ladder.** The port has no refund status read, and
  nothing settles a `pending` refund — so every refund vpay can create today
  stays `pending`. See [ledger](/payments/ledger).
- **Contradictions are logged, not acted on.** A rail that reports the opposite
  of a settled charge raises an alert and changes nothing. The classifier is
  unit-tested; neither call site is reached by any test.
- **Orange's `notif_token` is not checked** against the stored one; the callback
  route discards it rather than trusting it.

## What can go wrong

The [worker-queue runbook](vpay:docs/runbooks/worker-queue.md) covers the four
failure shapes — a dead-lettered job, a stranded lease, a charge escalated to
`unresolved`, and a rail contradicting a settled charge — with the SQL to find
each. Two rules from it are worth knowing before an incident:

- **Do not raise `--worker-concurrency` above 5.** A worker refuses a value
  above `vpay_db::MAX_CONNECTIONS / 2` at boot (exit 78). Scale with more
  replicas.
- **Do not force an old charge terminal.** Age is not evidence; reconcile
  against the rail's statement
  ([unresolved-charges runbook](vpay:docs/runbooks/unresolved-charges.md)).

## Status in this release

| Part                                                | Status                   | Evidence                                                                                                                                                                                                                                             |
| --------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Durable queue, claim, leases                        | <Status s="built" />     | `two_workers_claiming_together_never_take_the_same_job`; lease reaping at boot and on its timer                                                                                                                                                      |
| Poll ladder and 24-hour escalation                  | <Status s="partial" />   | `worker_recovery.rs`, `worker_e2e.rs` against real Postgres and a WireMock rail; Notch Pay's sandbox run (2026-10-21) watched the first 15 minutes of the ladder; the 24-hour escalation was not observed there                                      |
| Immediate escalation of `NeedsReconciliation`       | <Status s="partial" />   | Four cases in `worker_recovery.rs` against WireMock's Notch Pay and a real Postgres, at the production horizon; no real Notch Pay charge has reached `unresolved` this way                                                                           |
| Callback endpoint registration (`ensure_callbacks`) | <Status s="unproven" />  | `callback_registration.rs`, six cases against a WireMock Notch Pay and a real Postgres, one proving an unset `register` asks a Notch Pay account nothing; never run against a real Notch Pay account; `off` for Notch Pay unless set                 |
| Callback route                                      | <Status s="partial" />   | Eleven cases in `provider_callback.rs`; **no rail has ever called it**; MTN's `PUT` or `POST` and Orange's `order_id` are open                                                                                                                       |
| Callback signature check (RFC-0014)                 | <Status s="partial" />   | `a_webhook_the_rail_did_not_sign_moves_nothing_and_a_signed_one_settles` against a WireMock Notch Pay and a real Postgres, each guard mutation-checked; `Verified`, offline, on four real sandbox webhooks (2026-10-24); none through a running vpay |
| Graceful drain under SIGTERM                        | <Status s="partial" />   | Both arms in `worker_kill9.rs`; MTN only, rail and receiver are WireMock                                                                                                                                                                             |
| `prompt_ttl_seconds` / `prompt_expired_at`          | <Status s="not-built" /> | No column, no config key, no event                                                                                                                                                                                                                   |
| Refund polling                                      | <Status s="not-built" /> | No refund status read on the port                                                                                                                                                                                                                    |
| Contradiction alert call sites                      | <Status s="unproven" />  | Wired; not reached by any test                                                                                                                                                                                                                       |
| Operator runbooks                                   | <Status s="unproven" />  | Queries run against a migrated database; never followed against a running deployment                                                                                                                                                                 |

The full record is the **Status** section of
[the reconciler flow](vpay:docs/flows/reconciler.md#status).

## Go deeper

- [docs/flows/reconciler.md](vpay:docs/flows/reconciler.md) — the source of
  truth for this page
- [docs/reference/vpay-worker.md](vpay:docs/reference/vpay-worker.md) — why the
  loop, the drain and the reapers are shaped as they are
- [docs/runbooks/worker-queue.md](vpay:docs/runbooks/worker-queue.md) — dead
  letters, stranded leases, contradictions
- [docs/runbooks/unresolved-charges.md](vpay:docs/runbooks/unresolved-charges.md)
  — reconciling an escalated charge
- [Operator runbooks](/operate/runbooks) on this site
- Skill: [vpay-reconciler](skill:vpay-reconciler)
