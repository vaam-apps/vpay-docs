---
title: "Reconciler: timers and callbacks"
description: Why the reconciler's timers assert nothing, and why a rail's callback is only a hint.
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

# Reconciler: timers and callbacks

Part of [Reconciler](/payments/reconciler).

## Timers assert nothing

```mermaid
sequenceDiagram
    autonumber
    participant W as worker
    participant R as rail
    participant DB as Postgres
    participant H as operator
    loop poll ladder, up to 24 h from charges.created_at
        W->>R: authenticated status query
        R-->>W: pending
    end
    W->>DB: charge unresolved, intent unchanged
    W->>H: alert - reconcile against the rail's statement
    loop every hour, still polling
        W->>R: status query
        R-->>W: pending
    end
    R-->>W: succeeded at hour 30
    W->>DB: one transaction - charge and intent succeeded, payment_intent.succeeded
```

- **At 24 hours still pending**, the charge moves to `unresolved`. It is still
  polled, once an hour, and it raises an alert for a human to reconcile against
  the rail's settlement statement. The intent stays where it was. **The payment
  is not lost; it is escalated.** It is never dead-lettered.
- **The escalation does not depend on the rail answering.** A rail whose
  endpoint is down still has its charges escalated at the horizon.
- **It does not always wait for the horizon.** A `NeedsReconciliation` answer
  takes the same escalation on the first read that gets it. A resubmit that
  gets one escalates from `submitting` once; when its job runs again an hour
  later it finds the charge outside `submitting` and finishes, so the rail is
  never sent the charge again. Four cases in `worker_recovery.rs` prove this
  against WireMock's Notch Pay and a real Postgres, at the production 24-hour
  horizon. No real Notch Pay charge has reached `unresolved` this way.
- **A late success is a normal transition** — minute 40, or hour 30 from
  `unresolved`. It emits a plain `payment_intent.succeeded`, no special case. A
  late decline settles the same way.

::: warning The prompt-expiry half is not built
The design also has a rung at `prompt_ttl_seconds` (default 900): mark
`prompt_expired_at`, clear `next_action`, and emit `payment_intent.processing`
with `expired: true` so a merchant's UI can stop saying "check your phone".
**None of that exists in <Release />** — no column, no config key, no event. It was
deferred deliberately. Only the 24-hour rung runs.
:::

## Callbacks are hints

A rail's callback never changes state. `POST /provider/{code}/callback` extracts
identifiers only (the adapter's `parse_callback` cannot return a status), looks
the reference up, asks the rail's adapter to check the callback, and in one
transaction enqueues the charge's poll (a no-op if it already exists) and pulls
it forward. The authenticated status query is the only thing that moves money.

The route answers `202` whether or not the reference names a charge — on
purpose, so that an unauthenticated endpoint is not an oracle for "does this
charge exist". Only two things get a different answer: a `{code}` that names
no rail this process links is a `404`, identical to the router's own fallback,
and a body that is not a notification the rail could have sent is a `400`.

```mermaid
flowchart LR
    CB["POST /provider/{code}/callback"] --> A{"an adapter for code?"}
    A -->|"no"| NF["404, the router's fallback"]
    A -->|"yes"| PC["parse_callback - identifiers only"]
    PC -->|"not a notification this rail could send"| BR["400"]
    PC --> V{"reference names a charge?"}
    V -->|"no"| X["202, logged at info"]
    V -->|"yes"| VC{"verify_callback - headers and raw body"}
    VC -->|"Invalid or Unavailable"| W["202, nothing moved, logged at warn"]
    VC -->|"Verified, NotChecked or NoSecret"| J["one transaction - enqueue poll ON CONFLICT DO NOTHING, then pull it forward"]
    J --> OK["202"]
    J -.->|"the worker later"| Q["authenticated status query settles it"]
```

It pulls a poll forward only if the poll is parked further out than the ladder's
first rung (10 s), and refuses a leased or dead-lettered one, so an
unauthenticated caller cannot spend a rail request on a poll that was about to
happen anyway. There is **no rate limit** on the route beyond that, and **no
rail has ever called it**: every body it has parsed was transcribed from vpay's
own adapter docs.

**A rail that signs its callbacks has them checked**
([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md), since v0.12.0).
Between finding the charge and moving its poll, the route hands the adapter the
headers and the raw body (`verify_callback`). Only `notchpay` checks: its
`x-notch-signature`, where the rail's Hash Key is configured
([Notch Pay](/rails/notchpay-callbacks#webhook-signatures)). MTN and Orange answer
`NotChecked`. A refused callback gets the same `202` and moves nothing, and the
ladder still asks the rail at its next rung. A verified one is still only a
hint: what the check buys is that an anonymous POST stops pulling a signing
rail's polls forward. Each verdict is counted on
`vpay_provider_callbacks_total{provider,verdict}`. The check is proven against
a WireMock Notch Pay and a real Postgres
([verification](vpay:docs/status/verification/2026-10-23-webhook-signatures.md)),
and on 2026-10-24 offline against four real Notch Pay webhooks a capture
endpoint recorded, all `Verified`; **none has reached a running vpay**
([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)).

**Where a rail sends its callbacks** is a capability of the adapter
(`Capabilities::callback_url_mode`). MTN and Orange are told the URL on every
submit. Notch Pay holds it registered against the merchant's account. The
worker's sixth singleton, `ensure_callbacks`, can keep it there: with a rail's
`callbacks.register: ensure` it lists the account's endpoints at every worker
start and hourly and creates vpay's when it is missing, and with `check` it
only lists and reports
([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)). It never
modifies or deletes an endpoint, and it is proven against a WireMock Notch Pay
only. A rail is checked under a database lock, so two passes never check it at
once. Since v0.14.1 a check the rail refused or did not answer releases that
lock before it returns; before, a pass started straight afterwards could find
it still held, report the rail `locked` and leave it unchecked until the next
pass an hour later
([verification](vpay:docs/status/verification/2026-10-25-callback-lock-release.md)). **Since v0.12.0 Notch Pay's default is `off`**: with `register` unset,
vpay asks a Notch Pay account nothing, and the operator registers vpay's URL in
Notch Pay's dashboard ([Notch Pay](/rails/notchpay-callbacks#callbacks)). In the sandbox
an endpoint created through Notch Pay's API delivered nothing, and one
registered in the dashboard delivered (2026-10-24). None of this changes what a callback can do, and a rail with no
endpoint registered sends nothing: its charges settle by polling.

**A callback that never arrives costs time, not correctness.** MTN's own
documentation says it sends a callback once and has no retry mechanism, and no
Orange source says either way. Of the rails linked, only Notch Pay's reference
mentions retrying, and it asks for a `200`, so whether it counts vpay's `202` as
delivered is an open question. A callback vpay misses is not resent. The poll
ladder queries the rail at its next rung whether or not one arrives.

Two more things about real callbacks are open, and each would cost latency only.
MTN's own pages disagree on whether it calls back with `PUT` or `POST`; the
route is `POST` only, so a `PUT` would be refused. And third-party sources
describe Orange's notification with no `order_id`, which Orange's parser
requires, so every real Orange callback would be a `400`. Neither has been
settled, because no real callback has reached vpay.
