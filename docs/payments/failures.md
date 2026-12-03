---
title: Failure codes
description:
  The closed FailureCode vocabulary a declined charge carries, what each code
  means, and which rail can actually produce which code.
status: partial
sources:
  - docs/flows/failures.md
  - docs/status/verification/2026-09-15.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/flows/adapter-notchpay.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
skills:
  - vpay-payments
  - vpay-mtn-momo
  - vpay-orange-money
  - vpay-notchpay
---

# Failure codes

When a rail declines a payment, the merchant does not see MTN's, Orange's or
Notch Pay's error string. They see a **`FailureCode`**: a closed vocabulary of eleven codes
owned by vpay's core, into which each adapter maps its rail's own reasons. A
merchant integrates against the list once, and it does not grow when a rail is
added. This page gives the vocabulary, how rail reasons map into it, and — just
as important — which codes each rail can actually produce.

Agents working on this should load [vpay-payments](skill:vpay-payments).

## The vocabulary

| Code                       | Meaning                                 | Payer can retry?    | Whose problem     |
| -------------------------- | --------------------------------------- | ------------------- | ----------------- |
| `insufficient_funds`       | Not enough balance                      | Yes, new intent     | Payer             |
| `payer_timeout`            | Never approved in time                  | Yes, new intent     | Payer             |
| `payer_declined`           | Actively rejected the prompt            | Yes, new intent     | Payer             |
| `invalid_payer`            | Identifier not valid on this rail       | No — fix the number | Payer/merchant    |
| `payer_limit_reached`      | Wallet or KYC-tier limit                | Later               | Payer             |
| `payer_account_blocked`    | Payer account not active                | No                  | Payer             |
| `invalid_payee`            | Merchant's receiving account invalid    | No                  | Merchant config   |
| `payee_account_blocked`    | Merchant's receiving account not active | No                  | Merchant config   |
| `provider_account_blocked` | **Your** partner account is blocked     | No                  | **Page yourself** |
| `provider_unavailable`     | Rail down or timing out                 | Yes, later          | You               |
| `provider_error`           | Unmapped; carries the raw reason        | Unknown             | Investigate       |

"New intent" is literal: an intent can hold only one charge, ever, so a retry is
a new PaymentIntent
([lifecycle](/payments/lifecycle#one-charge-per-intent-forever)).

## How a rail's answer becomes a code

```mermaid
flowchart TD
    A["rail answers a submit or a status query"] --> B{"a decline, or a failure to answer?"}
    B -->|"transport error or unreadable body"| T["ProviderError::Transport or Malformed - not a decline, retried"]
    B -->|"401 or 403 on our credentials"| PAB["provider_account_blocked - pages"]
    B -->|"a documented decline reason"| M{"in the adapter's mapping table?"}
    M -->|"yes"| FC["the mapped FailureCode"]
    M -->|"no"| PE["provider_error, raw reason kept"]
    FC --> S["charges.failure_code and failure_raw"]
    PE --> S
    PAB --> S
    S --> L["intent: last_payment_error, payment_intent.payment_failed"]
```

The rail's own word survives in `failure_raw`, which is stored and logged. Only
the taxonomy code and a generic message are public. A decline at submit answers
the confirm with `409 charge_declined`. A decline found later arrives as the
same `payment_intent.payment_failed` event, whether the poll ladder found it or
the worker met it resubmitting a charge the confirm left unresolved.

## Which rail can produce which code

The vocabulary says what each code **means**. It does not say whether anything
can **produce** it — and MTN can produce all eleven, while Orange can produce
three and Notch Pay six.

| Code                       | MTN MoMo                                    | Orange Money                | Notch Pay (stub only)                                                |
| -------------------------- | ------------------------------------------- | --------------------------- | -------------------------------------------------------------------- |
| `insufficient_funds`       | `NOT_ENOUGH_FUNDS`                          | —                           | —                                                                    |
| `payer_timeout`            | `COULD_NOT_PERFORM_TRANSACTION`, `EXPIRED`  | `EXPIRED`                   | `expired`, `abandoned`                                               |
| `payer_declined`           | `PAYMENT_NOT_APPROVED`, `APPROVAL_REJECTED` | —                           | `canceled`                                                           |
| `invalid_payer`            | `PAYER_NOT_FOUND`                           | —                           | a `422` on process naming `phone` alone                              |
| `payer_limit_reached`      | `PAYER_LIMIT_REACHED`                       | —                           | —                                                                    |
| `payer_account_blocked`    | `SENDER_ACCOUNT_NOT_ACTIVE` †               | —                           | —                                                                    |
| `invalid_payee`            | `PAYEE_NOT_FOUND`                           | —                           | —                                                                    |
| `payee_account_blocked`    | `PAYEE_NOT_ALLOWED_TO_RECEIVE`              | —                           | —                                                                    |
| `provider_account_blocked` | `NOT_ALLOWED`, HTTP 401/403                 | HTTP 401/403                | HTTP 401/403                                                         |
| `provider_unavailable`     | `SERVICE_UNAVAILABLE` on a `FAILED` body    | —                           | a `409` on initialize with no submit ever made (ADR-0032)            |
| `provider_error`           | anything unmapped                           | `FAILED`, anything unmapped | `failed`, `rejected`, any other `400`/`422` on initialize or process |

† `SENDER_ACCOUNT_NOT_ACTIVE` and `COULD_NOT_PERFORM_TRANSACTION` are **not** in
MTN's published `ErrorReason` enum. Both are mapped anyway, and declared as
unpublished reasons in the adapter.

### Why Orange can say so little

Orange documents five statuses — `INITIATED`, `PENDING`, `SUCCESS`, `EXPIRED`,
`FAILED` — and no sub-reason for `FAILED`. Its protocol cannot say "not enough
funds" or "no such payer". A payer who clicks _Cancel_ on Orange's page arrives
as `EXPIRED`, indistinguishable from one who walked away, so `payer_declined` is
unreachable on Orange. vpay refuses to invent a `CANCELLED` to make the rails
look alike.

### Why Notch Pay can say so little

Notch Pay's status read carries a status and no reason. On 2026-10-21 its
sandbox, asked through vpay's probe, read its outcome numbers as `complete`,
`failed` (other failure), `expired` (timeout) and `canceled` (canceled by
user), with no reason field. So `insufficient_funds` is unreachable there.
Since v0.9.1 `canceled` maps to `payer_declined`, on that evidence; it was
`provider_error` before. Anyone holding the merchant's public key can cancel a
payment too ([Notch Pay](/rails/notchpay#the-production-risk)), so a `canceled`
read is evidence of a decline, not proof of whose. The "insufficient funds" number read
`complete` for less than was asked, which the adapter refuses rather than
counting as a success. Since v0.11.0 that refusal is `NeedsReconciliation`, and
the worker escalates the charge to `unresolved` on the first such read; it was
`Malformed`, retried quietly for 24 hours, before. A `503` or a timeout is a
transport error, never a decline. `provider_unavailable` comes from one place
only, since v0.11.0: the first of the adapter's two calls,
[`prepare`](/rails/notchpay-payment#the-push-payment), answered `409` for a reference
no submit was ever made for. That is an initialize whose answer was lost and
that prompted nobody, so the charge fails and the payer can try again
([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md)).

`invalid_payer` comes from one place too, since v0.12.0: a number from the
other network. When the payer chose a network, vpay sends Notch Pay `cm.mtn` or
`cm.orange`, and Notch Pay refuses a number that network does not take at the
second call with a `422` whose `errors` name `phone`. Fixing that is the
payer's, so it is `invalid_payer`, the maintainer's choice on 2026-10-23. Only a
process `422` naming `phone` and nothing else counts: a `422` naming another
field, or `phone` beside another, and the same refusal on the first call (never
measured) stay `provider_error`, because those may be vpay's own request at
fault. The message is vpay's own, so Notch Pay's, which may quote the number
back, never reaches the merchant
([verification](vpay:docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md)).

**The column heads say "stub only" because each row's proof is a WireMock
case.** The adapter has also read Notch Pay's sandbox, through vpay itself, on
two days. On 2026-10-21 three test-mode payments went through: one read
`failed` and became `provider_error`, and the "insufficient funds" number's
short `complete` was refused on every read after the first. On 2026-10-22 the
timeout number read `expired` and became `payer_timeout`, and the canceled
number read `canceled` and became `payer_declined`, each with
`payment_intent.payment_failed`. Those three rows of the Notch Pay column, and
no others, have been witnessed against the real sandbox. The
`provider_unavailable` and `invalid_payer` rows have met WireMock only. Notch
Pay's wrong-network `422` was measured on 2026-10-23 through vpay's probe, not
through vpay, which has never sent `cm.mtn` or `cm.orange` to Notch Pay. Notch
Pay's production has never been called.

::: tip For merchants
Write one branch per code — that is the right integration. Do **not** assume
every branch is reachable on the rail in front of you: on Orange only
`payer_timeout`, `provider_account_blocked` and `provider_error` can occur, and
Notch Pay adds `payer_declined`, `invalid_payer` and `provider_unavailable`.
:::

### No code is deleted

A code nothing produces is a documented reservation, not dead weight. The
vocabulary is a wire contract, and removing a variant would break a merchant
deserialising it. What keeps promises honest instead is a test:
`the_declines_prove_every_code_each_rail_can_produce` holds the conformance
cases against each adapter's `PRODUCED_FAILURE_CODES`, so a code that gains a
producer without a case — or a case for a code the adapter does not declare —
fails.

## `provider_error` is an alert, not a resting place

A rising `provider_error` rate means an adapter's mapping table has drifted
behind the rail's real error strings. Alert on it; do not tolerate it. The
runbook is [provider-error-rate](vpay:docs/runbooks/provider-error-rate.md).

## Status in this release

| Part                                | Status                  | Evidence                                                                                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The taxonomy                        | <Status s="built" />    | `vpay-core::failure`                                                                                                                                                                                                                                                                                                                                                                                 |
| MTN mapping table                   | <Status s="partial" />  | Row by row in both directions; checked against MTN's published enum; every mapped reason has a WireMock case                                                                                                                                                                                                                                                                                         |
| Orange mapping                      | <Status s="partial" />  | Its documented statuses mapped and tested; proven only against WireMock                                                                                                                                                                                                                                                                                                                              |
| Notch Pay mapping                   | <Status s="partial" />  | The eleven documented statuses mapped and unit-tested; five driven against WireMock, plus `provider_unavailable` from `prepare`'s `409` and `invalid_payer` from a process `422` on the phone alone; through the adapter the sandbox witnessed `failed`, `expired` and `canceled` becoming `provider_error`, `payer_timeout` and `payer_declined`                                                    |
| Decline reaching the merchant       | <Status s="partial" />  | `409 charge_declined`, `last_payment_error`, one `payment_intent.payment_failed` — rails are stubs                                                                                                                                                                                                                                                                                                   |
| Mappings faithful to the real rails | <Status s="unproven" /> | Every decline at submit came from WireMock. MTN's sandbox was called on one day (2026-09-15) and produced no decline. Notch Pay's sandbox declined two payments with a mapped reason on 2026-10-22, `payer_timeout` and `payer_declined`, from its documented test numbers, and failed one into `provider_error` on 2026-10-21. Orange has never been called, and neither has Notch Pay's production |

The first documented sandbox session took three runs: the first two stopped at
the token mint on adapter bugs, and the third settled its charge. Over seven
payments succeeded across the 2026-09-15 testing; no charge decline was
observed, so those successes did not test any row of the tables above. The
initial session is recorded in
[vpay's verification log for 2026-09-15](vpay:docs/status/verification/2026-09-15.md).

Notch Pay's sandbox run of 2026-10-21 put three payments through the adapter:
one succeeded, one read `failed` and became `provider_error`, and one read
`complete` for less than its amount and was refused
([vpay's verification log](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)).
The run of 2026-10-22 put the other three of Notch Pay's six outcome numbers
through: the timeout number failed `payer_timeout`, the canceled number failed
`payer_declined`, and the Orange number succeeded
([its verification log](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)).
Those are the only declines with a mapped reason that a real rail has
produced through vpay, and vpay's failure flow now says so. They are sandbox
test numbers, not payers.

The full record is the **Status** section of
[the failure taxonomy flow](vpay:docs/flows/failures.md#status).

## Go deeper

- [docs/flows/failures.md](vpay:docs/flows/failures.md) — the source of truth,
  including the conformance case per row
- [docs/flows/adapter-mtn-momo.md](vpay:docs/flows/adapter-mtn-momo.md) and
  [docs/flows/adapter-orange-money.md](vpay:docs/flows/adapter-orange-money.md)
  and [docs/flows/adapter-notchpay.md](vpay:docs/flows/adapter-notchpay.md) —
  each rail's mapping
- [Errors](/payments/errors) — how `charge_declined` is classified, and why it
  is not the `FailureCode` itself
- Skill: [vpay-payments](skill:vpay-payments)
