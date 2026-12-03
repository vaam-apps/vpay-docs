---
title: "MTN MoMo: credentials, refunds and the sandbox"
description: How vpay holds MTN MoMo credentials and tokens, refunds through Disbursements, and what the sandbox testing of 2026-09-15 showed.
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

# MTN MoMo: credentials, refunds and the sandbox

Part of [MTN MoMo](/rails/mtn-momo).

## Credentials and tokens

The most common onboarding bug is confusing MTN's three credential layers:

```mermaid
flowchart TD
    SK["Subscription key<br/>Ocp-Apim-Subscription-Key<br/>one per product"] --> TOK
    AU["API user + API key<br/>created once via POST /v1_0/apiuser"] --> TOK
    TOK["POST /{product}/token/<br/>HTTP Basic, JSON grant"] --> BT["Access token<br/>expires_in 3600<br/>one per product"]
    BT --> COL["Collections: requesttopay,<br/>status, basicuserinfo"]
    BT --> DIS["Disbursements: transfer<br/>never called"]
```

Collections and Disbursements are **separate products** with separate
subscription keys and separately scoped tokens. vpay configures them separately
and **no Disbursements key falls back to its Collections twin**:

| Product       | Subscription key                            | API user                         | API key                            |
| ------------- | ------------------------------------------- | -------------------------------- | ---------------------------------- |
| Collections   | `credentials.subscription_key`              | `settings.api_user`              | `credentials.api_key`              |
| Disbursements | `credentials.disbursement_subscription_key` | `settings.disbursement_api_user` | `credentials.disbursement_api_key` |

The Collections keys are required at boot (a missing one is exit 78); the
Disbursements keys are not, and an empty one makes `refund` answer
`ProviderError::Config` naming it. Rotating them is covered by the
[rail-credential runbook](vpay:docs/runbooks/rotate-rail-credentials.md).

### The token grant — the one thing a real call proved

```http
POST /collection/token/          (or /disbursement/token/)
Authorization: Basic base64(api_user:api_key)
Ocp-Apim-Subscription-Key: <that product's key>
Content-Type: application/json

{"grant_type":"client_credentials"}
```

The body and its content type are load-bearing. Against MTN's real sandbox, a
bodyless POST answered `411 Length Required`, and the same grant sent
form-encoded answered a `200` "Request Rejected" HTML page. Only the JSON
spelling returns a token. Orange's adapter posts the form-encoded spelling, so
the two are not interchangeable. The WireMock token stub now requires the JSON
body, so this regression cannot go green again. **The Disbursements mint is
assumed to behave the same way; nobody has called it.**

### The token cache

Each adapter caches one bearer per product, treated as expired a minute before
MTN's `expires_in`. The cache key is a length-prefixed SHA-256 fingerprint of
the subscription key, API key and API user (plus the product), so rotating only
the API key evicts the old bearer immediately, and a second configuration never
reuses the first's token. A `401` re-mints exactly once and then reports
`provider_account_blocked`; a `500` is never retried by the adapter. Tokens and
credentials are redacted from `Debug`.

## Refunds via Disbursements

An MTN refund is a Disbursements `transfer` to the payee the merchant names in
`destination[mtn_momo][msisdn]` or, since v0.13.0, under the type the charge
records, `destination[mtn_wallet][msisdn]`. The type is what to send for a
charge routed here as `mtn_wallet` without reading where it went. Since v0.14.0
the intent says where: its `payment_method_details.rail` is `mtn_momo`, so the
rail code works too
([the merchant API](/api/requests#payment-method-types-and-routing)). The call is
written:

```http
POST /disbursement/v1_0/transfer
Authorization: Bearer <disbursement-scoped token>
Ocp-Apim-Subscription-Key: <disbursements key>
X-Target-Environment: sandbox | mtncameroon
X-Reference-Id: <the refund's provider_reference_id>

{ "amount": "5000", "currency": "XAF", "externalId": "<the same reference>",
  "payee": { "partyIdType": "MSISDN", "partyId": "237600000200" },
  "payerMessage": "…", "payeeNote": "…" }
```

A `202` maps to `Refunded` with `fee: None` — **accepted, not settled**. A
`409 RESOURCE_ALREADY_EXIST` answers the same, which is what makes a crash-retry
safe rather than a second payout. `401`/`403` is `provider_account_blocked` on
our Disbursements credentials.

::: danger Written, WireMock-proven, rail-unproven — never called
**MTN's Disbursements product has never been called by vpay** — not in
production, not in the sandbox, not once. No real Disbursements credential
exists anywhere in the project; in `config/application.yml` the three keys are
empty, so on every deployment `refund` answers `ProviderError::Config`. Only the
e2e/demo compose stack carries stub values, aimed at a `wiremock/wiremock`
container. And even an accepted transfer leaves the refund `pending` forever:
vpay never reads the transfer's status back, because the port has no refund
status read. **No rail has ever refunded anything.**
:::

What a first real Disbursements call would have to confirm: that its token mint
wants the same JSON grant; that the path is `/disbursement/v1_0/transfer` and
the member is `payee`; that a `202` really is empty and carries no fee; that
`409` is the duplicate answer on this product too; and whether MTN issues one
API user across both products. MTN's portal publishes no OpenAPI schema for the
Disbursement API, so the adapter reuses the Collections failure table.

## The sandbox testing of 2026-09-15 {#the-sandbox-run-of-2026-09-15}

Over seven payments succeeded during this testing. Valantine Suh
(@Valsuh45), who performed the tests, confirmed that count on 2026-10-20. That
is a correction to the testing record, not a new test run: vpay's record first
reported one payment, and until later the same day it also named the
maintainer as the person who ran the tests.

**The first recorded payment.** Using the `live` profile
(`deployment.livemode: false`, on `localhost`), a EUR `mtn_momo` PaymentIntent (`pi_xxd2xj1e914e16c6m63gezag`) was
created, confirmed with MTN's stock sandbox test MSISDN `46733123454`, and
reached `succeeded` about a minute later, when the worker's
`GET /collection/v1_0/requesttopay/{ref}` observed the settlement. That
documented session took three runs: the first two found the two halves of the token-grant bug above (no body,
then the wrong spelling), which the WireMock suite could not see because its
stub accepted what the adapter sent; the third settled. Those three attempts
are not the total number of payments tested that day.

| Proven against MTN's real sandbox                    | Not proven                                                                                      |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| The Collections token mint (JSON grant)              | Any MTN **production** call; the production `base_url` and `target_environment` are unconfirmed |
| `submit` → `requesttopay` accepted                   | Any real payer — the test MSISDN auto-settles; no handset was prompted, no money moved          |
| `query_status` observing success; intent `succeeded` | Any decline or failure code                                                                     |
| Sandbox `base_url` and `target_environment: sandbox` | The account-holder lookup against the real sandbox                                              |
| EUR as the sandbox currency (it rejects XAF)         | Disbursements, token or transfer — never called                                                 |
|                                                      | The callback reaching vpay, and whether it is a `POST` or a `PUT`; the 401 → re-mint path       |

To reproduce it yourself, follow vpay's
[live sandbox runbook](vpay:docs/runbooks/live-sandbox-test.md): it needs your
own Collections credentials, Postgres, the server, the worker and the browser
checkout page. Since <Release /> it also needs vpay's two response keys and the
merchant's Ed25519 signing key, because `/v1` is signed. The 2026-09-15 run
used the bearer token `/v1` took then, and **nothing has re-run the sandbox
through the signed transport**.

| Environment value    | Sandbox                                                     | Cameroon production                          |
| -------------------- | ----------------------------------------------------------- | -------------------------------------------- |
| `base_url`           | `https://sandbox.momodeveloper.mtn.com` (called 2026-09-15) | `https://proxy.momoapi.mtn.com` — to confirm |
| `target_environment` | `sandbox` (called 2026-09-15)                               | `mtncameroon` — to confirm                   |
| `currency`           | EUR only                                                    | XAF                                          |

::: tip WireMock steering numbers are not real payers
The demo and conformance stubs key their scenarios on documentation MSISDNs —
for example `237600000100` settles, `237600000101` is `insufficient_funds`,
`237600000102` is `payer_timeout` and `237600000103` is `payer_declined`. They
mean nothing to MTN's sandbox; against the real sandbox use `46733123454`.
:::
