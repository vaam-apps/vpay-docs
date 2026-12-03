---
title: Crash safety
description:
  The write-before-network rules that let vpay crash at any point in a confirm
  without losing or double-charging a payment.
status: partial
sources:
  - docs/flows/crash-safety.md
  - docs/reference/vpay-worker.md
  - docs/reference/vpay-api/confirm-path.md
  - docs/adr/0026-the-database-clock-schedules-jobs.md
  - docs/flows/adapter-notchpay.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/status/verification/2026-10-23-two-step-submit.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-reconciler
  - vpay-payments
---

# Crash safety

A process can die at any instant — between a database commit and a network call,
or halfway through reading a rail's answer. On a payment path the question is
always the same: after the restart, can vpay still name the transaction the
payer may have acted on? vpay's crash-safety design is one sentence applied
twice:

> **Never let a payer act on a transaction you cannot later name.**

The two flow shapes apply it at different moments, because the payer becomes
able to act at different moments. On a **push** rail the payer can act as soon
as the request leaves vpay, so the reference must be durable _before_ submit. On
a **redirect** rail the payer can act only once they hold a URL, so the rail's
token must be durable _before_ the redirect. A push rail that names the payment
by **its own** reference, which Notch Pay does, needs a third arrangement: two
calls with a commit between them.

Agents working on this should load [vpay-reconciler](skill:vpay-reconciler).

This page continues on [Crash safety: two-step and redirect rails](/payments/crash-safety-other-rails).

## Push rails (MTN MoMo): persist the reference before submit

MTN acknowledges `requesttopay` with **202 and an empty body**. There is no
transaction id in the response — the id _is_ the `X-Reference-Id` vpay sent. The
payer's handset starts prompting before vpay knows whether its request
succeeded. Generate a reference in memory, send it, crash before writing it
down, and you have created a payment you can never observe.

So the confirm path writes first and calls the network second:

1. mint the `provider_reference_id`;
2. **commit** the charge in `submitting` carrying that reference, together with
   the `poll_charge` job that will drive it, in one transaction;
3. insert a `provider_requests` row with `status_code IS NULL` — "about to
   send";
4. call the adapter's `submit`;
5. record what came back on that row, and move the charge to `submitted`.

```mermaid
sequenceDiagram
    autonumber
    participant S as vpay-server confirm
    participant DB as Postgres
    participant R as MTN MoMo
    S->>DB: COMMIT charge submitting with reference, plus poll_charge job
    Note over S,DB: kill point 1 - charge durable, no provider_requests row
    S->>DB: INSERT provider_requests, status_code NULL
    S->>R: POST /collection/v1_0/requesttopay with X-Reference-Id
    Note over S,R: kill point 2 - request sent, answer never recorded
    R-->>S: 202, empty body
    S->>DB: record status_code on provider_requests
    Note over S,DB: kill point 3 - answer recorded, charge still submitting
    S->>DB: charge submitted, intent processing
```

The diagram shows the accepted case. Step 5 has two orders, chosen by the
answer. An **accepted** submit records the row first and moves the charge
second, so a crash between them is kill point 3: an answered row beside a
`submitting` charge, which the worker reads as "the rail took it" and advances.
A **declined** submit does the opposite: vpay fails the charge first (charge
`failed`, intent back to `requires_payment_method` with the reason, one
`payment_intent.payment_failed`, in one transaction) and only then records the
row as answered
([`finish_confirm`](vpay:backends/crates/vpay-api/src/v1/payment_intents.rs)).
Recorded first, a crash or a refused settlement would leave that same answered
row beside a `submitting` charge, and the worker would advance a charge the rail
had refused. As it is, a refused settlement leaves the charge `submitting` and
the row unanswered, which is what a crash before the answer leaves: the worker
resubmits into the same decline and fails the charge itself. If the row cannot
be completed after the decline has settled, the confirm still answers
`409 charge_declined`; the failure is logged and the row stays pending.

Every kill point leaves a committed charge **and** a job behind, because the job
is committed in step 2's transaction. That is the reason it is enqueued there
rather than beside step 5: kill points 1 and 2, precisely the recovery cases,
would otherwise leave a charge nothing would ever ask the rail about.

When that job becomes claimable is decided on **Postgres' clock**, not the API
host's. Step 2 passes the poll's grace period as a delay and the statement
computes `now() + grace`
([ADR-0026](vpay:docs/adr/0026-the-database-clock-schedules-jobs.md)), so an API
host whose clock runs behind or ahead of the database neither eats into nor
stretches the grace. No ordering and no kill point changed with it.

[Notch Pay](/rails/notchpay), the other push rail, cannot be called this way,
because it names the payment by its own reference rather than vpay's; see
[two-step push rails](/payments/crash-safety-other-rails#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)
below.

### The retry rule

If submit times out or errors, **do not generate a new reference** — retry with
the same one. The adapter contract requires a duplicate submission to be
reported as `Submitted`, not as an error, which is what makes a resubmit safe. A
fresh reference on retry is how you double-charge a customer.

### Recovering a `submitting` charge

`submitting` covers two physically different situations, and the worker tells
them apart with `provider_requests`. It reads the latest **`submit`** row and
nothing else:

| Evidence                          | What happened                  | Action                                                                                                                               |
| --------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| Charge younger than 60 s          | A confirm may still be running | **Wait** — reschedule once, for the rest of the window, and touch nothing                                                            |
| No `provider_requests` row        | Crashed before the POST        | **Resubmit**, same reference                                                                                                         |
| Row exists, `status_code IS NULL` | POST issued, outcome unknown   | **Poll**. Only after 3 consecutive `NotFound` **and** at least 60 s, treat it as never received and resubmit with the same reference |
| Row has a status code             | The rail answered              | Advance the bookkeeping from the code — no rail call                                                                                 |

```mermaid
flowchart TD
    A["poll_charge finds a charge in submitting"] --> B{"older than not_found_window, 60 s?"}
    B -->|no| W["Wait - a confirm may still be in its rail call"]
    B -->|yes| F{"flow shape"}
    F -->|redirect| D["fail it - provider_unavailable, intent back to requires_payment_method"]
    F -->|push| P{"latest provider_requests row"}
    P -->|none| RS["resubmit under the same reference"]
    RS -->|"the rail declines it"| FD["fail the charge - payment_failed, intent back to requires_payment_method"]
    RS -->|"the adapter refuses it, or the call fails"| Q
    P -->|"status_code IS NULL"| Q["poll the rail"]
    Q -->|"3 NotFound over 60 s or more"| RS
    Q -->|"any other answer"| ADV["advance from the rail's answer"]
    P -->|"has a status code"| ADV
```

Three details matter:

- **The age guard comes first.** A charge in `submitting` is also the ordinary
  state of a confirm still inside its rail call; younger than the window,
  nothing on disk distinguishes the two. The age is measured by Postgres at both
  ends, so a worker host with a fast clock cannot shrink the window.
- **A bare `NotFound` never fails a charge.** Resubmitting is always safe, so
  every ambiguity resolves toward "find out", never "give up". The threshold
  needs both conditions because three polls can happen in under a second, and a
  rail that is merely slow to index a new charge looks identical to one that
  never received it.
- **The table applies only while the charge is `submitting`.** Once the rail has
  answered, a `NotFound` is an ordinary pending answer: the ladder keeps
  running.

The table is a pure function, `vpay_worker::recovery::recovery_step`, over the
flow shape, the latest submit attempt, the `NotFound` streak, the charge's age
and the window.

Three more things about the rows it reads:

- **`NULL` on a `submit` row means the outcome is unknown, not that the rail
  said nothing.** A resubmit that ends in any error other than a decline is
  written `NULL` with its `error_kind`: a transport failure, a misconfiguration,
  an answer the adapter refuses as `Malformed`, which MTN's unfollowed `307` is,
  or `NeedsReconciliation`, which Notch Pay's unresolvable `409` has been since
  v0.11.0. The next poll then reads the middle row and polls, instead of reading
  the bottom row and advancing a charge whose fate nobody knows. A
  `NeedsReconciliation` resubmit also escalates the charge to `unresolved` at
  once, so it is never resubmitted again
  ([reconciler](/payments/reconciler-callbacks#timers-assert-nothing)).
- **A resubmit the rail declines ends the table for that charge.** The worker
  fails it (charge `failed`, intent back to the payer with the reason, one
  `payment_intent.payment_failed`) and only then marks the attempt row answered,
  so no path leaves an answered row beside a `submitting` charge. A failed
  charge is not polled, so nothing resubmits it again. The decline is trusted
  because a resubmit happens only when the rail has no record of the reference,
  and the port's contract is that a duplicate is reported as `Submitted`, never
  as an error. A rail that declined a duplicate instead would break that
  contract, and vpay would not see a payment the rail then took. No resubmit
  has yet met a real rail.
- **A status read is a different operation, and no row of this table reads
  it.** A read the rail answered and the adapter refused is written with the
  `0` sentinel and an `error_kind`, because `NULL` on a read would claim "no
  answer" for an answer that came. A read that never reached the rail, or one
  the rail answered with a `5xx`, stays `NULL`: the port cannot tell those
  apart.

## One charge per intent

Both enforcement points lean on a database index:
`one_charge_per_intent ON charges (payment_intent_id)`, plain and not partial. A
confirm that is retried cannot produce a second charge
(`a_second_confirm_cannot_produce_a_second_charge`), and the runbook for stuck
charges says it outright: do not create a replacement charge on the same intent
— the database refuses it, and this scenario is why. See
[the payment lifecycle](/payments/lifecycle#one-charge-per-intent-forever).

A related consequence: because confirm moves the intent only **after** the rail
answers, every kill point leaves a live charge against an intent still reading
`requires_payment_method`. The settlement's guard accepts that status alongside
`processing` and `requires_action`, so a recovered charge settles instead of
dead-lettering.

## Status in this release

| Part                                                 | Status                   | Evidence                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Write-before-network ordering in confirm             | <Status s="built" />     | `redirect_confirm_commits_the_rails_material_before_it_answers`, `an_unreachable_rail_leaves_the_charge_where_recovery_expects_it`                                                                                                                                                               |
| Recovery table read by the worker                    | <Status s="built" />     | `worker_recovery.rs`, 36 cases against real Postgres, none ignored                                                                                                                                                                                                                               |
| Two-step submit on Notch Pay (ADR-0032)              | <Status s="partial" />   | Six cases in `worker_recovery.rs` and two in `confirm_rails.rs`, against WireMock's Notch Pay and a real Postgres; vpay has never run the split against Notch Pay's sandbox, whose answers to the same two calls were measured through the probe; the ADR is Accepted                            |
| A declined submit fails the charge before its row    | <Status s="partial" />   | Same order in `vpay-api`'s confirm and the worker's resubmit (`a_decline_the_database_refuses_to_settle_leaves_the_attempt_unanswered`, `a_resubmit_the_rail_declines_fails_the_charge_and_is_recorded_as_answered`); proven against real Postgres, with the decline itself coming from WireMock |
| Kill point 2 and mid-poll crash under real `SIGKILL` | <Status s="partial" />   | `worker_kill9.rs` — MTN only, rail is a WireMock container                                                                                                                                                                                                                                       |
| Kill point 1 under a real signal                     | <Status s="not-built" /> | Only written, not caused: there is no network call at that instant for a signal to land during                                                                                                                                                                                                   |
| Any kill case on Orange Money                        | <Status s="not-built" /> | Neither kill case exercises the redirect rail                                                                                                                                                                                                                                                    |
| Recovery against a real rail                         | <Status s="unproven" />  | Every recovery case is proven against a stub speaking the documented protocol. Neither the MTN sandbox payments of 2026-09-15 nor Notch Pay's of 2026-10-21 and -22 exercised a recovery case                                                                                                    |

What is proven is that vpay executes its recovery table correctly — not that the
rails behave as vpay's documents claim. The full record is the status notes in
[the crash-safety flow](vpay:docs/flows/crash-safety.md).

## Go deeper

- [docs/flows/crash-safety.md](vpay:docs/flows/crash-safety.md) — the source of
  truth, including the test history
- [docs/reference/vpay-worker.md § Recovering a `submitting` charge](vpay:docs/reference/vpay-worker.md)
  — the code's side
- [docs/runbooks/unresolved-charges.md](vpay:docs/runbooks/unresolved-charges.md)
  — reading `provider_requests` by hand
- [Reconciler](/payments/reconciler) — the worker that runs the recovery
- Skill: [vpay-reconciler](skill:vpay-reconciler)
