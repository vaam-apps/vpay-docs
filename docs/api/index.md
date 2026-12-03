---
title: Merchant API
description:
  What vpay serves on /v1 in this release, how its surfaces differ, and the
  rules every call follows — Idempotency-Key, errors, and what a refund's 201
  does not mean.
status: partial
sources:
  - docs/api/README.md
  - README.md
  - docs/flows/merchant-auth/resource-contract.md
  - docs/status/backend.md
  - docs/rfc/0003-refunds-destinations-and-the-first-ledger-postings.md
  - docs/adr/0024-customer-filters-and-manual-payments.md
  - docs/adr/0025-session-customer-onto-intent.md
  - docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/sdks/parity.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
  - examples/merchant-curl/README.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Merchant API

`/v1` is the API a merchant's own backend calls. Its object model, form
encoding, error envelope and idempotency semantics are Stripe's, so an existing
Stripe integration reads naturally against it. Its **authentication is not**
Stripe's: there is no API key. Since <Release /> every call is a **signed
message** under an Ed25519 key the merchant registered, and every answer is one
signed by vpay ([Signed requests](/api/signed-requests)). Where a deployment's
`auth.methods` permits it, a bearer token from OAuth2 `client_credentials` +
`private_key_jwt` is accepted beside the signature
([Authentication](/api/authentication)).

Every route below is real — it answers with real rows from a real Postgres — but
the rails behind the money-moving ones have only ever been WireMock stubs, apart
from over seven successful MTN **sandbox** payments on 2026-09-15 and six
test-mode payments through Notch Pay's **sandbox** on 2026-10-21 and -22. Read
[Status](/guide/status) before you build on anything here.

Agents working on this surface should load
[vpay-merchant-api](skill:vpay-merchant-api).

This page continues on [Payment methods, idempotency and refunds](/api/requests).

## The surfaces and their credential models

vpay exposes three authenticated HTTP surfaces (five where a deployment turns on
the console's pairing route and the MCP endpoint) and one public callback path.
They are kept apart on purpose — the API reference calls conflating any of them
a security bug.

| Surface                     | Caller                      | Credential                                                                                       | Page                                                      |
| --------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| `/v1`                       | the merchant's backend      | a signed message; a bearer token too where `auth.methods` permits it                             | [Signed requests](/api/signed-requests)                   |
| `/v1/browser`               | the payer's browser         | publishable key + the intent's (or session's) `client_secret`                                    | [Browser checkout](/checkout/browser)                     |
| `/dash/v1`                  | a staff member              | a signed message under a paired console key; a staff session token where `human_login` is served | [Dashboard auth](/dashboard/authentication)               |
| `/svc/v1`                   | a registered service (vaam) | a signed message under a `service_clients` key with a capability                                 | [Dashboard auth](/dashboard/authentication#pairing-a-key) |
| `/mcp/v1`                   | a merchant's AI agent       | a bearer token whose audience is the MCP endpoint; opt-in                                        | [MCP for agents](/api/mcp)                                |
| `/provider/{code}/callback` | a rail                      | none — a callback only pulls a status query forward, never changes state                         | [Reconciler](/payments/reconciler)                        |

`/v1/browser` is **not** a second way into `/v1`: it has its own route table,
its own 404 fallback and CORS, and exactly one route that is not a `GET`.
`/dash/v1` is mounted only on a deployment that configures a console or a staff
sign-in, `/svc/v1` only with a `dashboard:` block, and `/mcp/v1` only when
`deployment.surfaces` names `mcp`; no deployment running any of them is on
record. The provider callback route is
proven against WireMock and has never been called by MTN, Orange or Notch Pay.

![vpay system overview: merchant, vpay-server serve and worker, Postgres, rails, checkout, dashboard and webhooks](/images/architecture.svg){.diagram}

## What is served on `/v1`

Outside the signature, by necessity: `GET /healthz`,
`GET /.well-known/vpay-auth` (which methods this deployment serves) and, where
`machine_tokens` is permitted, the merchant OAuth provider —
`POST /v1/oauth/token`, `GET /v1/oauth/.well-known/openid-configuration` and
`GET /v1/oauth/jwks.json`. Everything else sits behind a signature (or a bearer
token, where permitted) and a scope check:

| Resource                               | Methods                                                            |
| -------------------------------------- | ------------------------------------------------------------------ |
| `/v1/payment_intents`                  | `POST`, `GET`, `GET {id}`, `POST {id}/confirm`, `POST {id}/cancel` |
| `/v1/checkout/sessions`                | `POST`, `GET`, `GET {id}`, `POST {id}/expire`                      |
| `/v1/customers`                        | `POST`, `GET`, `GET {id}`, `POST {id}`, `DELETE {id}`              |
| `/v1/invoices`                         | `POST`, `GET`                                                      |
| `/v1/invoices/{id}`                    | `GET`, `POST`, `PATCH`, `DELETE`                                   |
| `/v1/invoices/{id}/finalize`           | `POST`                                                             |
| `/v1/invoices/{id}/void`               | `POST`                                                             |
| `/v1/invoices/{id}/mark_uncollectible` | `POST`                                                             |
| `/v1/invoices/{id}/pay`                | `POST`                                                             |
| `/v1/invoice_items`                    | `POST`                                                             |
| `/v1/invoice_items/{id}`               | `GET`, `POST`, `PATCH`, `DELETE`                                   |
| `/v1/events`                           | `GET`, `GET {id}`                                                  |
| `/v1/refunds`                          | `POST`, `GET`                                                      |
| `/v1/refunds/{id}`                     | `GET`, `POST`                                                      |
| `/v1/refunds/{id}/cancel`              | `POST`                                                             |
| `/v1/account_holders`                  | `GET`                                                              |

The table is the constant `vpay_api::V1_ROUTES`, and a boundary test walks that
constant rather than a list of its own, asserting every entry answers the coarse
`401` to an unsigned request — so a route cannot be mounted without being
covered. The same 37 operations are the contract table in `vpay-wire` that a
signature binds, and the rows of the [MCP parity table](/api/mcp#the-nine-tools).

`POST` and `PATCH` are one handler on `/v1/invoices/{id}` and
`/v1/invoice_items/{id}`. Stripe's API has no `PATCH`, so an existing client
sends `POST`; `PATCH` sits beside it because a partial update is what the verb
means. There is no collection `GET` on `/v1/invoice_items` — an invoice's lines
are read from the invoice.

### Filtering a list by customer

`GET /v1/payment_intents`, `GET /v1/checkout/sessions` and `GET /v1/refunds`
accept `customer=cus_…` since vpay 0.6.0
([ADR-0024](vpay:docs/adr/0024-customer-filters-and-manual-payments.md)). The
value is checked for shape only: another merchant's customer, an unknown one and
one of yours with no rows all answer the same `200` with an empty page, never a
`404`, and a malformed value is a `400` naming `customer`. The cursors page
inside the filtered set. What each list compares:

- **payment intents:** their own `customer`;
- **checkout sessions:** their **own** `customer`, the one the page renders;
- **refunds:** their intent's `customer`, because a refund has none.

A session that names a customer on an intent with none now writes that customer
onto the intent in the same transaction
([ADR-0025](vpay:docs/adr/0025-session-customer-onto-intent.md)), so for
sessions created from vpay 0.6.0 on the three lists agree. Older intents were
not backfilled: a payment collected through such a session is listed by the
sessions filter and not by the other two. A server older than 0.6.0 ignores
`customer` and returns the whole list.

```mermaid
flowchart LR
  OP["A signed request<br/>(or a bearer token,<br/>where permitted)"]
  subgraph Payments
    PI["/v1/payment_intents"]
    CS["/v1/checkout/sessions"]
    RF["/v1/refunds"]
  end
  subgraph Billing
    CU["/v1/customers"]
    IN["/v1/invoices"]
    II["/v1/invoice_items"]
  end
  subgraph Reads
    EV["/v1/events"]
    AH["/v1/account_holders"]
  end
  BAL["GET /v1/balance"]
  OP -- "verified + scope" --> Payments
  OP -- "verified + scope" --> Billing
  OP -- "verified + scope" --> Reads
  CS -. "references one" .-> PI
  RF -. "against one" .-> PI
  IN -. "bills one" .-> CU
  II -. "lines of a draft" .-> IN
  IN -. "pay mints" .-> PI
  BAL:::gone
  classDef gone stroke-dasharray: 5 5
  OP -. "not routed: 404" .-> BAL
```

### Scopes

Two scopes exist: `payments:write` for any method that is not a read, and either
`payments:read` or `payments:write` for `GET`/`HEAD`. A signed call's scopes are
its registration's. A valid credential with neither scope is a `403 forbidden`,
not a `401` — the credential is fine, it just authorises nothing. A verified
request to a path with no route is `404 unknown_route`.

## Bodies and errors

Request bodies are `application/x-www-form-urlencoded`, bracket-nested the way
Stripe's SDKs send them (`metadata[order_id]=1234`,
`payment_method_types[0]=mtn_momo`; the unindexed `[]` spelling is accepted
too). A JSON body is refused with a `400` telling you to send a form, and a body
over **64 KiB** is refused. Since v0.12.0 a confirm's `payment_method_options` must be a
map: a plain string there is refused, where it used to be accepted. Amounts are integer minor units — see
[Money](/payments/money).

Every non-2xx response the API renders is Stripe's envelope, sealed like any
other answer when the request was signed:

```json
{
  "error": {
    "type": "invalid_request_error",
    "code": "…",
    "message": "…",
    "param": "…"
  }
}
```

The status, `type` and `code` are derived from one classification of the failing
error, never chosen per handler, so the same failure always gets the same
answer. `message` never carries hosts, table names or credentials. Two responses
are produced above that renderer and carry an empty or plain-text body instead:
a `405` (right path, wrong method) and a `413` (body too large). And a refusal
by the signed transport is **not** the envelope at all: it is one coarse,
unsigned `401` whatever the cause ([Signed requests](/api/signed-requests#what-a-refusal-looks-like)).
The full category table is on [Errors](/payments/errors).

## `GET /v1/balance` is not routed

It answers the honest `404` from the nest's fallback, to a verified caller, because there is no ledger read path — a `200` would mean somebody
invented a resource. Both SDKs can call it and get that `404`.

## Status in this release

| Part                                        | Status                   | Evidence                                                                                                                                  |
| ------------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Signed `/v1`, and the coarse `401`          | <Status s="built" />     | `signed_transport.rs` over a real router and Postgres; see [Signed requests](/api/signed-requests#status-in-this-release)                 |
| A bearer token beside it (`auth.methods`)   | <Status s="partial" />   | router and fixture tests; the round trip against real tables is CI's                                                                      |
| The merchant MCP endpoint                   | <Status s="partial" />   | a first slice: nine tools over a real Postgres and OP, opt-in, no pod; see [MCP for agents](/api/mcp)                                     |
| Payment intents, checkout sessions          | <Status s="partial" />   | real routes and rows; over seven MTN sandbox payments succeeded and Notch Pay's sandbox took six; other rail evidence is stub-based       |
| Payment-method types and routing            | <Status s="partial" />   | WireMock and a real Postgres; one provisional score component; no SDK support; the outcome is on `/v1` since v0.14.0, the decision is not |
| Customers, invoices, events                 | <Status s="built" />     | container-backed integration suites through the shipping router                                                                           |
| Idempotency                                 | <Status s="built" />     | every row of the table above is a named integration test against a real Postgres                                                          |
| Refunds                                     | <Status s="unproven" />  | routes and rows are real; no rail has ever refunded and nothing settles `pending`                                                         |
| `GET /v1/balance`                           | <Status s="not-built" /> | honest `404`                                                                                                                              |
| Rate limiting on `/v1` or `/v1/oauth/token` | <Status s="not-built" /> | left to an ingress nothing in the repository verifies                                                                                     |

The full record is [docs/api/README.md](vpay:docs/api/README.md) and
[docs/status/backend.md](vpay:docs/status/backend.md).

## Go deeper

- [API reference, every route and its answers](vpay:docs/api/README.md)
- [README — what is served on `/v1` today](vpay:README.md)
- [The resource contract the SDKs implement](vpay:docs/flows/merchant-auth/resource-contract.md)
- [RFC-0003: refunds and their destinations](vpay:docs/rfc/0003-refunds-destinations-and-the-first-ledger-postings.md)
- [Raw HTTP walkthrough, over a sealing CLI](vpay:examples/merchant-curl/README.md)
- [Signed requests](/api/signed-requests), [MCP for agents](/api/mcp)
- Skill: [vpay-merchant-api](skill:vpay-merchant-api)
