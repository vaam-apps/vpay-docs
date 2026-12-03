---
title: "Notch Pay: the push payment"
description: How a Notch Pay push payment runs through vpay, and how Notch Pay's statuses map to vpay's.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-two-step-submit.md
  - docs/status/verification/2026-10-23-needs-reconciliation.md
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/providers.md
  - docs/reference/vpay-notchpay.md
  - docs/runbooks/notchpay-sandbox-test.md
  - config/application-notchpay-sandbox.yml
skills:
  - vpay-notchpay
  - vpay-provider-adapters
---

# Notch Pay: the push payment

Part of [Notch Pay](/rails/notchpay).

## The push payment

A charge is **two port calls with a commit between them**
([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md),
since 2026-10-23). The adapter declares `SubmitSteps::PrepareThenSubmit`, the
only rail that does.

```mermaid
sequenceDiagram
    autonumber
    participant API as vpay-api
    participant DB as Postgres
    participant A as notchpay adapter
    participant N as Notch Pay
    participant P as Payer handset
    participant W as vpay worker
    Note over A,N: The wire calls have met Notch Pay's real sandbox through vpay (six payments, 2026-10-21 and -22) and WireMock. vpay's two port calls and per-network channels have met WireMock only, and the probe measured Notch Pay's side of both. Production never. No webhook has reached a running vpay, and four reached a dashboard-registered capture endpoint on 2026-10-24.
    API->>A: prepare(charge, config)
    A->>N: POST /payments (amount, XAF, phone, reference = charge UUID)
    N-->>A: 201 pending, reference trx.…, trxref = charge UUID
    A-->>API: notchpay_reference = trx.… (nobody prompted yet)
    API->>DB: commit trx.… on the charge, then the submit row
    API->>A: submit(charge, config)
    A->>N: POST /payments/{trx.…} (channel cm.mtn, cm.orange or cm.mobile, and the phone)
    N->>P: USSD prompt
    N-->>A: 202
    A-->>API: Submitted (no redirect)
    opt webhook (a hint only, and none has reached vpay yet)
        N->>API: POST /provider/notchpay/callback
        API->>A: verify_callback(headers, raw body)
        A-->>API: Verified, Invalid or NoSecret
        API-->>N: 202, poll pulled forward unless Invalid
    end
    W->>A: query_status(charge, config)
    A->>N: GET /payments/{trx.…}
    N-->>A: pending, complete, failed, expired, canceled, …
    A-->>W: ChargeStatus
```

Every call carries `Authorization: <public_key>`, `X-Grant: <private_key>` and
the configured request deadline, and the client follows no redirect.
**`prepare`** is `POST /payments` with vpay's own reference: it creates the
payment, **prompts nobody**, and returns Notch Pay's `trx.…`. The core commits
that reference on the charge, then writes the `submit` row. **`submit`** is
`POST /payments/{notchpay_reference}`, by the reference the charge now holds,
and is the call that prompts the payer. A first answer with no Notch Pay
reference, or one whose `trxref` is not this charge's, is `Malformed`, and
nothing is sent to the payer.

**The channel follows the payer's network.** Notch Pay is the first rail that
serves two payment-method types, `mtn_wallet` and `orange_wallet`, so the
[router](/rails/provider-port) can choose it for either. `submit` sends
`cm.mtn` for a charge whose method type is `mtn_wallet`, `cm.orange` for
`orange_wallet`, and `settings.channel` (`cm.mobile`) for a charge confirmed by
the rail code `notchpay`, which carries no type. That is proven against a
WireMock Notch Pay whose request journal shows the channel sent
([verification](vpay:docs/status/verification/2026-10-23-method-type-routing.md));
vpay itself has not sent `cm.mtn` or `cm.orange` to Notch Pay. The probe has:
every MTN outcome number on `cm.mtn` and every Orange one on `cm.orange` read
what it read on `cm.mobile`, each within about 5 seconds.

**A number the chosen network does not take is `invalid_payer`.** Sent on the
other network's channel, a number is refused at process with a `422` whose
`errors` name only `phone` ("Invalid CM Mobile Money", "Invalid CM Orange
Money", as the probe measured). The adapter maps exactly that to
`Rejected { invalid_payer }`, with a message of vpay's own so the number is
never quoted back. A `422` that names any other field stays `provider_error`,
as does the same refusal on initialize, which was not measured. Proven against
a WireMock Notch Pay that answers what the sandbox answered
([verification](vpay:docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md));
vpay has not sent such a number to Notch Pay.

The read is `GET /payments/{notchpay_reference}`, and its answer must name the
charge's own reference as `trxref`, or it is `Malformed`. A charge holding no
`notchpay_reference` needs an operator (`NeedsReconciliation`) before any
request: that is key material vpay lost, never `NotFound`.

Notch Pay's specification shows vpay's own reference in those paths. The
sandbox answered `404` "Payment Not Found" to every process and read by it and
accepted only its own `trx.…`. In every one of the six runs the charge held
its `trx.test_…` after submit, and every read made by it was answered.

**The crash window, closed on vpay's side.** Notch Pay's reference exists only
in the initialize answer, and the sandbox's `GET /payments?search=` does not
find a payment by vpay's reference. Before 2026-10-23 a crash between the
prompt and the reference being stored left a payment vpay could not read. Now
the reference is committed before anything prompts, so a crash leaves one of
three states:

| After the crash                              | What recovery does                                                                                                             |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| a `prepare` row, no `trx.…`, no `submit` row | the retried `prepare` meets `409`; nobody was prompted, so the charge fails `provider_unavailable` and the payer can try again |
| the `trx.…` held, no `submit` row            | the retry skips `prepare` and prompts by the held reference: one initialize, one process                                       |
| the `trx.…` held, an unanswered `submit` row | the poll reads by the held reference; nothing is sent again                                                                    |

A charge left in flight by the earlier one-call build, with an unanswered
`submit` row and no `trx.…`, may have prompted the payer, and still needs an
operator. A lost initialize leaves a payment on Notch Pay that nobody
processed, which Notch Pay is expected to expire after three hours, by its own
wording. This is proven against WireMock and a real Postgres, each guard
mutation-checked
([verification](vpay:docs/status/verification/2026-10-23-two-step-submit.md)),
and vpay has **not** run the split against Notch Pay.

The probe measured Notch Pay's side of it on 2026-10-23
([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)).
A payment initialized and never processed still read `pending` after an
hour. A process 300 s after its
initialize was accepted and read `complete` about 5 s later. The same
reference sent again answered `409` "Reference already existing", which is
what the adapter expects. A process 3600 s late was accepted, but the payment
stalled in `processing` and did not complete.

## Status mapping

| Notch Pay status                            | vpay `ChargeStatus`                                                                                          |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `pending`, `processing`, `incomplete`       | `Pending`. `incomplete` (paid less than asked) is never a success                                            |
| `complete`, `refunded`, `partialy-refunded` | `Succeeded`, **only if** `amount`, `amounts.total` and currency are the charge's; else `NeedsReconciliation` |
| `canceled`                                  | `Failed(payer_declined)`                                                                                     |
| `failed`, `rejected`                        | `Failed(provider_error)`                                                                                     |
| `expired`, `abandoned`                      | `Failed(payer_timeout)`                                                                                      |
| any other status, or none                   | `Malformed`                                                                                                  |
| `404` "Payment not found"                   | `NotFound`, which is never on its own a failure ([crash safety](/payments/crash-safety))                     |

The read names no failure reason. On 2026-10-21 the sandbox's outcome numbers
read `complete` (MTN and Orange success), `failed` (other failure), `expired`
(timeout) and `canceled` (canceled by user), with no reason field. So this rail
produces `payer_timeout`, `payer_declined`, `provider_error`,
`provider_account_blocked`, `provider_unavailable` (the `409` for a payment
nobody was prompted for) and `invalid_payer` (a process `422` on the phone
alone). It never produces `insufficient_funds`. See
[failures](/payments/failures).

Through vpay, every one of those numbers has now run. The MTN and Orange
success numbers became `succeeded`, each with one balanced ledger capture and
the event `payment_intent.succeeded`. The "other failure" number became
`provider_error`, the timeout number `payer_timeout` and the cancel number
`payer_declined`, each with the intent back at `requires_payment_method`. Each
settled on the worker's second read, 11 to 15 seconds after create, with no
webhook. The failure numbers that ran through vpay were MTN's. Notch Pay's
testing page gives the same five outcome numbers for Orange, and the probe ran
Orange's on `cm.orange` on 2026-10-23, where they read as MTN's do; vpay itself
has not run Orange's failure path.

**The "insufficient funds" number reads `complete`, for less than was asked**
(`amount` 107, `amounts.total` 105, in step 1). Comparing `amount` alone would
have made it a success. A success needs `amounts.total` to be the charge's
too, and a read with no `amounts` is refused as well. In step 5 the charge
was refused on every read after the first and never succeeded; under the code
of that day it would have reached `unresolved` only after 24 hours.
**Since 2026-10-23** ([#313](https://github.com/vaam-apps/vpay/issues/313))
such an answer is `NeedsReconciliation`: the worker makes the charge
`unresolved` on the first read that says so, and an operator is alerted. That
is proven against WireMock and a real Postgres
([verification](vpay:docs/status/verification/2026-10-23-needs-reconciliation.md)),
not against Notch Pay.

A success with no `id` records Notch Pay's `trx.…` reference as the provider
transaction id, since the sandbox's answers carry no `id`.
