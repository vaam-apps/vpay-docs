---
title: MTN MoMo
description:
  How vpay's MTN Mobile Money adapter takes a push payment, mints and caches
  tokens, maps MTN's failure reasons, and what over seven successful real
  sandbox payments on 2026-09-15 did and did not prove.
status: partial
sources:
  - docs/flows/adapter-mtn-momo.md
  - docs/status/verification/2026-09-15.md
  - docs/runbooks/live-sandbox-test.md
  - docs/runbooks/rotate-rail-credentials.md
  - docs/flows/reconciler.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
skills:
  - vpay-mtn-momo
  - vpay-provider-adapters
---

# MTN MoMo

MTN Mobile Money Cameroon is vpay's **push** rail: vpay asks MTN to prompt the
payer's handset, the payer approves with their PIN, and vpay learns the outcome
by asking MTN — never by trusting a notification. It was the first rail vpay
called for real: over seven payments succeeded against MTN's **sandbox** during
testing on 2026-09-15. (Notch Pay's sandbox has since taken six payments
through vpay's adapter; see [Notch Pay](/rails/notchpay). Orange has never been
called.) Everything else on this page — refunds, the decline vocabulary,
production, the callback — is proven against WireMock stubs or not at all.

Since v0.12.0 `mtn_momo` serves the payment-method type `mtn_wallet`, and so
does `notchpay`. A confirm by type is routed to one of the two (see
[the merchant API](/api/requests#payment-method-types-and-routing)); with the default
equal weights the tie-break sends `mtn_wallet` here. A merchant naming the
rail code `mtn_momo` gets this rail, as before.

Agents working on this adapter should load [vpay-mtn-momo](skill:vpay-mtn-momo).

This page continues on [MTN MoMo: credentials, refunds and the sandbox](/rails/mtn-momo-operations).

## Why MTN is a safe push rail

A push rail is only safe if two things hold, because the payer's phone starts
buzzing _before_ vpay learns whether its own request succeeded
([the provider port](/rails/provider-port-rails#adding-a-rail)). MTN satisfies both:

| Precondition                                | MTN                                                   |
| ------------------------------------------- | ----------------------------------------------------- |
| The caller supplies its own reference       | Yes — `X-Reference-Id`, which _is_ the transaction id |
| Final status is queryable by that reference | Yes — `GET /collection/v1_0/requesttopay/{ref}`       |

So a crash after the submit is recoverable: vpay minted the reference, stored
it, and can always ask about it. A duplicate submit is answered
`409 RESOURCE_ALREADY_EXIST`, which the adapter reports as `Submitted`, not as
an error.

## The push charge

```mermaid
sequenceDiagram
    autonumber
    participant M as Merchant server
    participant API as vpay-api
    participant A as mtn_momo adapter
    participant MTN as MTN Collections
    participant P as Payer handset
    participant W as vpay worker
    M->>API: POST /v1/payment_intents/{id}/confirm (mtn_momo, payer MSISDN)
    API->>A: submit(charge, config)
    A->>MTN: POST /collection/token/ (Basic auth, JSON grant)
    MTN-->>A: access_token, expires_in 3600
    A->>MTN: POST /collection/v1_0/requesttopay (X-Reference-Id, X-Callback-Url)
    MTN-->>A: 202, empty body
    A-->>API: Submitted
    API-->>M: 200, intent processing, next_action null
    MTN->>P: payment prompt
    P->>MTN: payer enters PIN
    opt callback (a hint only, MTN documents one send and no retry, never yet received)
        MTN->>API: callback to /provider/mtn_momo/callback (method not settled: POST or PUT)
        API-->>MTN: 202 to a POST, poll job pulled forward
    end
    W->>A: query_status(charge, config)
    A->>MTN: GET /collection/v1_0/requesttopay/{ref}
    MTN-->>A: PENDING, SUCCESSFUL or FAILED
    A-->>W: ChargeStatus
    W->>W: settle charge and intent, emit payment_intent.succeeded
```

The collection request itself, as vpay's flow doc records it:

```http
POST /collection/v1_0/requesttopay
Authorization: Bearer <token>
Ocp-Apim-Subscription-Key: <collections key>
X-Target-Environment: sandbox | mtncameroon
X-Reference-Id: <the charge's provider_reference_id>
X-Callback-Url: https://<registered host>/provider/mtn_momo/callback

{ "amount": "5000", "currency": "XAF", "externalId": "<charge id>",
  "payer": { "partyIdType": "MSISDN", "partyId": "23767XXXXXXX" },
  "payerMessage": "…", "payeeNote": "…" }
```

`X-Callback-Url` is per request, and its host must match the
`providerCallbackHost` registered for the API user — otherwise MTN answers
`INVALID_CALLBACK_URL_HOST`. Settlement never depends on the callback arriving:
MTN signs nothing and sends no shared secret, so `parse_callback` returns the
reference (from `referenceId`, else `externalId`) and deliberately ignores the
body's `status`, and the callback check added in v0.12.0 has nothing to check
here: the adapter answers `NotChecked`. The worker's authenticated status query on the
[poll ladder](/payments/reconciler) is what moves money.

MTN's own documentation says it sends a callback **once**, has no retry
mechanism, and recommends polling. A callback vpay misses is, on that account,
not resent. That costs latency, not money: the poll ladder reads the charge at
its next rung either way.

::: warning Which HTTP method MTN sends the callback with is open
MTN's pages disagree. Its callback page says the callback "will be a POST
request" and also tells partners to allow both `PUT` and `POST` on the listener
host. Its "API Methods" section says `PUT` is what the Open API uses to send
callbacks. vpay's callback route mounts **`POST` only**, so a `PUT` meets the
same bare `405` a `GET` does (a test pins the `GET`; none sends a `PUT`). If MTN
sends `PUT`, every MTN callback is refused and, being sent once, lost. Nothing
was changed for this: no MTN callback has ever reached vpay, and vpay's flow
doc lists it as the first "to confirm with MTN" item.
[Issue #330](https://github.com/vaam-apps/vpay/issues/330), filed 2026-10-22,
is the human test that would settle it: three sandbox payments whose callbacks
land on a request inspector, recording each one's method and body and whether a
refused one is resent. Anyone with a Collections sandbox key can run it; nobody
has yet.
:::

## Failure mapping

MTN reports why a charge failed in `reason.code` on the status response. vpay's
table is checked against the seventeen-value `ErrorReason.code` enum on MTN's
developer portal, which MTN binds to exactly that field:

| MTN `reason`                                | vpay failure code                         |
| ------------------------------------------- | ----------------------------------------- |
| `NOT_ENOUGH_FUNDS`                          | `insufficient_funds`                      |
| `COULD_NOT_PERFORM_TRANSACTION` †           | `payer_timeout`                           |
| `EXPIRED`                                   | `payer_timeout`                           |
| `PAYMENT_NOT_APPROVED`, `APPROVAL_REJECTED` | `payer_declined`                          |
| `PAYER_NOT_FOUND`                           | `invalid_payer`                           |
| `PAYER_LIMIT_REACHED`                       | `payer_limit_reached`                     |
| `SENDER_ACCOUNT_NOT_ACTIVE` †               | `payer_account_blocked`                   |
| `PAYEE_NOT_FOUND`                           | `invalid_payee`                           |
| `PAYEE_NOT_ALLOWED_TO_RECEIVE`              | `payee_account_blocked`                   |
| `NOT_ALLOWED`                               | `provider_account_blocked`                |
| `SERVICE_UNAVAILABLE` / 503                 | `provider_unavailable`                    |
| anything else                               | `provider_error`, carrying MTN's own word |

† Not in MTN's published enum; kept and explicitly declared as unpublished.
`TRANSACTION_CANCELED` stays `provider_error` on purpose: MTN does not say _who_
cancels, and vpay will not tell a buyer they declined on the strength of a verb.
With these rows MTN can produce all eleven of vpay's failure codes — see
[failures](/payments/failures).

::: warning MTN returns some logical errors as HTTP 500
`INVALID_CURRENCY`, `NOT_ALLOWED_TARGET_ENVIRONMENT`,
`INVALID_CALLBACK_URL_HOST`, and an `INTERNAL_PROCESSING_ERROR` that can mean
insufficient funds _or_ a platform outage, all arrive as `500`. The adapter
parses the body's `code` before deciding anything and never blind-retries a 500.
:::

Every mapped row is driven against a real WireMock container by
`a_declined_charge_maps_to_the_documented_failure_code`. That proves the
mapping, not the rail: MTN types the field but does not promise which values its
Cameroon deployment will ever send. Over seven sandbox payments succeeded,
but **no charge decline has ever been observed from MTN**.

## What can go wrong

- **`411` or an HTML "Request Rejected" from the token endpoint** — the grant
  was not sent as JSON. Do not "simplify" it to Orange's form spelling.
- **`INVALID_CALLBACK_URL_HOST`** — the callback host is not the one registered
  for the API user. Payments still settle by polling, but the submit fails.
- **A sudden `provider_account_blocked`** — MTN refused our credentials; it
  pages, and is not a payer decline.
- **A rising `provider_error` share** — MTN sent a reason the table does not
  know; see [Runbooks](/operate/runbooks).

## Status in this release

| Part                                    | Status                  | Evidence                                                                                             |
| --------------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------- |
| Collections token mint                  | <Status s="partial" />  | Called against MTN's real sandbox on 2026-09-15                                                      |
| `submit` / `query_status` (push charge) | <Status s="partial" />  | Over seven sandbox payments succeeded 2026-09-15; WireMock conformance otherwise                     |
| `parse_callback` and the callback route | <Status s="unproven" /> | Built; only vpay's own tests have ever called it. The route mounts `POST` only; MTN's method is open |
| Failure mapping                         | <Status s="unproven" /> | Every row driven against WireMock; no MTN decline ever observed                                      |
| `refund` (Disbursements `transfer`)     | <Status s="unproven" /> | Written and WireMock-proven; never called; no real credential; refunds stay `pending`                |
| `account_holder_name`                   | <Status s="unproven" /> | WireMock only; `404` behaviour unverified. An empty or all-dots number is refused before any request |
| MTN production                          | <Status s="unproven" /> | Never called; production host and environment unconfirmed                                            |
| 401 → re-mint → retry                   | <Status s="unproven" /> | No test covers it                                                                                    |

The full record is in vpay's
[MTN adapter flow § Status](vpay:docs/flows/adapter-mtn-momo.md#status) and the
[2026-09-15 verification page](vpay:docs/status/verification/2026-09-15.md).

## Go deeper

- [Adapter: MTN MoMo Cameroon](vpay:docs/flows/adapter-mtn-momo.md) — every wire
  shape, the steering table, "Not proven", and "To confirm with MTN"
- [2026-09-15 — the first real rail call](vpay:docs/status/verification/2026-09-15.md)
- [Live sandbox runbook](vpay:docs/runbooks/live-sandbox-test.md)
- [Rotating a rail credential](vpay:docs/runbooks/rotate-rail-credentials.md)
- [The provider port](/rails/provider-port) and
  [account-holder lookup](/rails/account-holder-lookup) on this site
- Skill: [vpay-mtn-momo](skill:vpay-mtn-momo)
