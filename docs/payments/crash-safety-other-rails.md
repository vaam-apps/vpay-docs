---
title: "Crash safety: two-step and redirect rails"
description: How vpay keeps two-step push rails and redirect rails crash-safe, and how crash safety is tested.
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

# Crash safety: two-step and redirect rails

Part of [Crash safety](/payments/crash-safety).

## Two-step push rails (Notch Pay): commit the rail's reference before the prompt

Since v0.11.0
([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md),
which the maintainer accepted on 2026-10-23). Notch
Pay addresses a payment by its own `trx.…` reference, which exists only in the
answer to its first call, initialize; the call that prompts the payer, process,
and the status read both take that reference alone, and nothing finds a payment
by vpay's. Neither shape above covers that: MTN's argument needs the name to be
vpay's, and Orange's needs the payer's way in to be a URL vpay hands out. On
Notch Pay the payer's way in is a USSD prompt, sent by the second call.

Until v0.11.0 the adapter made both calls inside one `submit` and returned the
`trx.…` for the core to commit afterwards, so a crash between the prompt and
that commit left a payer holding a prompt for a payment vpay could never read.
Now the rail declares `SubmitSteps::PrepareThenSubmit`, and the core splits the
work into two port calls with a commit between them:

```mermaid
sequenceDiagram
    autonumber
    participant S as vpay-server confirm
    participant DB as Postgres
    participant R as Notch Pay
    S->>DB: COMMIT charge submitting with reference, plus poll_charge job
    S->>DB: INSERT provider_requests prepare, status_code NULL
    S->>R: prepare - POST /payments
    R-->>S: trx reference, nobody prompted
    S->>DB: COMMIT trx reference on the charge, prepare row answered
    Note over S,DB: the prompt is sent only after this commit
    S->>DB: INSERT provider_requests submit, status_code NULL
    S->>R: submit - POST /payments/{trx}
    R-->>S: 202, the payer is prompted
    S->>DB: record status_code, charge submitted
```

**The `submit` row is the proof that nobody was prompted.** Every build writes
one before every submit call, and since v0.11.0, on a two-step rail, it is
written only after the reference is committed. So a `submitting` charge with no `submit` row was never
prompted, on any build. A `prepare` row is never read as one. The worker's
resubmit reads the same fact and hands it to the adapter:

| Evidence                                          | What happened                                       | Action                                                                                                            |
| ------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| No `submit` row, no `trx.…`                       | Crashed before or during `prepare`; nobody prompted | **Resubmit**: `prepare`, commit, `submit`. A `409` here fails the charge cleanly                                  |
| No `submit` row, `trx.…` held                     | Crashed after the commit; nobody prompted           | **Resubmit**: `submit` by the held reference, no second `prepare`                                                 |
| `submit` row, `status_code IS NULL`, `trx.…` held | Prompt sent, answer lost                            | **Poll**, by the held reference, as for every rail                                                                |
| `submit` row, `status_code IS NULL`, no `trx.…`   | A one-call build's submit, from before v0.11.0      | **Escalate** to `unresolved` for an operator: there is no reference to read by, and a second `prepare` is refused |

The `409` in the first row means an earlier `prepare` created the payment on
Notch Pay and lost its answer. Since nobody was prompted, the charge fails
`provider_unavailable` through the same path a declined resubmit takes, and the
payer can try again on a new charge. The payment left on Notch Pay expires
there. Until it does, anyone holding the merchant's public key could process
it, which is the exposure
[ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md)
accepts.

**A lost prompt answer is not re-prompted.** In the third row the read decides.
If the prompt never reached Notch Pay the read says `pending`, and the charge
waits for Notch Pay's expiry and fails `payer_timeout`: one payer's wait, no
money. Re-sending the prompt from a poll is refused, because a prompt minutes
later reaches a payer who has left.

All of this is proven against WireMock and a real Postgres, **never by vpay
against Notch Pay**: six two-step cases in `worker_recovery.rs`, one per row,
one for a charge never sent, and the fourth row reached a second way, by its
resubmit as well as its poll; and two in `confirm_rails.rs`, which assert the
order of the rows and that a failed prompt leaves the charge holding its
`trx.…`. The sandbox payments of 2026-10-21 and -22 ran the one-call build.

Notch Pay's side of the split was measured on 2026-10-23, through vpay's probe
rather than vpay, which cannot reach Notch Pay from the session that ran it
([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)):

- A payment initialized and never processed read `pending` for at least an
  hour. That is what vpay leaves at Notch Pay when it stops between `prepare`
  and `submit`, and it stays open to whoever holds the public key for at least
  that long. Its eventual expiry was not seen.
- A process 300 s after the initialize was accepted and completed, as the
  worker's resubmit of a `prepare`d charge expects.
- A process 3600 s late was accepted (`202`), but whether it would complete is
  not shown: the payment stalled in `processing`, as others in the same session
  did while an endpoint created through Notch Pay's webhooks API existed. With
  that endpoint deleted, two payments on 2026-10-24 were final within about
  5 s: consistent with it having caused the stall, and still a correlation.
- The same reference sent again answered `409`, as the first row expects.

## Redirect rails (Orange Money): persist the token before redirect

The ordering is reversed, and it is safe for a reason worth stating plainly: the
payer cannot act until vpay hands them a URL.

```mermaid
sequenceDiagram
    autonumber
    participant M as Merchant
    participant S as vpay-server confirm
    participant DB as Postgres
    participant R as Orange Money
    S->>DB: COMMIT charge submitting, order_id, return_url, poll_charge job
    S->>R: POST /webpayment
    Note over S,R: crash here - the payer never got a URL, so no payment can exist
    R-->>S: pay_token and payment_url
    S->>DB: COMMIT pay_token and redirect_url on the charge, charge submitted
    Note over S,DB: the commit is the gate on the redirect
    S-->>M: 200, next_action.redirect_to_url built from the committed row
```

**If the submit response is lost, no payment can have occurred** — the payer was
never given the URL. That `order_id` is dead: the worker fails the charge with
`provider_unavailable` and the merchant creates a new PaymentIntent. It does
this without asking the rail, because Orange's `transactionstatus` needs the
`pay_token`, and the `pay_token` was in the response that was lost.

What would **not** be safe is emitting `redirect_to_url` before the token is
committed: a crash would then strand a payer mid-payment on Orange's page
against a charge vpay cannot query. So `next_action` is built only from the
committed row.

When a Checkout Session drives the charge, its `return_url` is also written
**before** the first commit and read back from that row at submit, so what the
rail is told, what `next_action` renders and what a resubmit would send are one
column.

::: tip Why Orange is integrable at all
Read naively, "status must be queryable by a reference you generated" would
disqualify Orange: its status call requires a `pay_token` that only exists in
the submit response. It does not disqualify it, because of the asymmetry above.
That is why vpay states its rail preconditions **per flow shape** rather than
universally.
:::

## How it is tested

- **Written crash states.** `worker_recovery.rs` builds each of the three kill
  points directly against a real Postgres, aged ninety seconds, then runs the
  real handler against a WireMock rail. The decisive assertion is that every
  `provider_requests` row for the charge carries the **same**
  `provider_reference_id`. Unaged copies of the same fixtures assert that
  nothing moves. The same file pins how a refused attempt is recorded: a status
  read the adapter refuses is answered and a `503` is not; a resubmit refused
  as `Malformed` stays unanswered; a resubmit the rail declines fails the
  charge, is recorded answered, and is not sent again by the poll that follows;
  and a declined submit whose settlement was lost is failed by the worker.
- **The two-step order.** On Notch Pay, `worker_recovery.rs` drives each row of
  [the two-step table](#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)
  with the stub's request journal asserted, so a case fails if a prompt was
  sent that should not have been; `confirm_rails.rs` asserts the confirm's row
  order.
- **The confirm's order on a decline.** `confirm_rails.rs` makes Postgres
  refuse the decline's settlement and asserts that the confirm leaves the
  attempt unanswered, and makes the attempt row refuse its completion after a
  settled decline and asserts that the merchant still gets the decline.
- **Real `SIGKILL`s.** `worker_kill9.rs` spawns the shipping binary as real
  processes against real Postgres and WireMock and kills them with signal 9: a
  worker killed mid-poll (the charge settles exactly once after its lease is
  reaped) and a server killed mid-submit (kill point 2 — the worker recovers by
  polling and **never** resubmits).
- **Graceful stops** are covered on
  [the reconciler page](/payments/reconciler#sigterm-and-the-drain).
