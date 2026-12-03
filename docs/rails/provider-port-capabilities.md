---
title: "The provider port: capabilities and callbacks"
description: Why vpay branches on a rail's capabilities and never on provider codes, and why a callback is only a hint.
status: partial
sources:
  - docs/flows/provider-port.md
  - docs/adr/0002-provider-port.md
  - docs/adr/0006-no-mocks-in-main-processes.md
  - docs/flows/payment-lifecycle.md
  - docs/reference/rails.md
  - docs/runbooks/provider-error-rate.md
  - docs/flows/adapter-notchpay.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/adr/0011-error-modelling.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/flows/reconciler.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-provider-adapters
  - vpay-conventions
---

# The provider port: capabilities and callbacks

Part of [The provider port](/rails/provider-port).

## Branch on capabilities, never on provider codes

The core asks an adapter what it can do and acts on the answer. The two
capabilities [ADR-0002](vpay:docs/adr/0002-provider-port.md) names are `flow`
and `supports_refunds`; the port now declares eleven.

| Capability                       | `mtn_momo`   | `orange_money`  | `notchpay`          | What the core does with it                                                                                                                                                                                                                                                                                       |
| -------------------------------- | ------------ | --------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `flow`                           | `Push`       | `Redirect`      | `Push`              | whether a confirm needs a payer number or a return URL, and whether `submit` may answer a `redirect_url`                                                                                                                                                                                                         |
| `supports_refunds`               | `true`       | `true`          | `true`              | refuses a refund on a rail with no refund API, with no rail-specific branch                                                                                                                                                                                                                                      |
| `supports_partial_refunds`       | `true`       | `false`         | `true`              | refuses a part-refund on a rail that declares `false`                                                                                                                                                                                                                                                            |
| `delivers_callbacks`             | `true`       | `true`          | `true`              | whether to expect a notification at all — which is a hint either way                                                                                                                                                                                                                                             |
| `requires_ip_allowlist`          | `true`       | `false`         | `false`             | an operational fact for a deployment, not a code path                                                                                                                                                                                                                                                            |
| `supports_account_holder_lookup` | `true`       | `false`         | `false`             | refuses `GET /v1/account_holders` with a `400` on a rail with no such API                                                                                                                                                                                                                                        |
| `refund_destination`             | `Required`   | `Required`      | `Origin`            | whether a refund needs an explicit payee; read by the refund route                                                                                                                                                                                                                                               |
| `callback_url_mode`              | `PerRequest` | `PerRequest`    | `Registered`        | whether the rail is told its callback URL on every submit, or holds it registered with the account, where the worker keeps it only when the rail's registration is on (since v0.11.0; `off` by default on `notchpay` since v0.12.0)                                                                              |
| `submit_steps`                   | `One`        | `One`           | `PrepareThenSubmit` | whether a charge is one call that prompts, or `prepare` then `submit` with the rail's reference committed between them (since v0.11.0)                                                                                                                                                                           |
| `method_types`                   | `mtn_wallet` | `orange_wallet` | both                | which payment-method types the rail serves; the router's eligibility filter reads this and nothing else. Boot refuses an enabled rail that serves none (since v0.12.0)                                                                                                                                           |
| `callback_check`                 | `None`       | `None`          | `Signature`         | what vpay's adapter checks on a callback: `None`, `Signature`, or `BodyToken` (a per-payment token in the body, which no adapter declares yet). Boot reads it to decide whether a missing signing secret refuses a livemode deployment, and refuses a signing setting on a rail that checks none (since v0.12.0) |

`notchpay` is the first shipping rail that declares `Origin`, so it is the first
on which the core **refuses** a refund `destination` rather than demanding one.
On an `Origin` rail the core hands the adapter the charge's `provider_txn_id`,
so the refund can name the payment it unwinds. Its `refund` is still a declared
token, so that arm moves no money yet.

`notchpay` is also the first rail to declare `Registered`,
`PrepareThenSubmit` and `Signature`, and the only one serving two method
types. A `providers[].callbacks` block on a `PerRequest` rail
refuses to boot, and so does `Registered` on a rail that does not declare
`delivers_callbacks`. `submit_steps` exists because Notch Pay names a payment
by **its own** reference, issued only in the answer to its first call; the
core puts a commit between that call and the prompt
([crash safety](/payments/crash-safety-other-rails#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)).

Since v0.12.0 the port also tells an adapter which **payment-method type** the
payer chose. `ChargeRef::method_type` is `mtn_wallet` or `orange_wallet`, or
none when the charge was confirmed by the code of a rail serving several types
(`notchpay`), and on every charge written before the change. An adapter serving one type may ignore it. `notchpay` reads it to
pick Notch Pay's channel: `cm.mtn` for `mtn_wallet`, `cm.orange` for
`orange_wallet`, and its configured `cm.mobile` when there is none. Which rail
serves a method-type confirm is the router's choice in `vpay-core`, made from
`method_types` and the operator's configured weights; it names no rail. See
[RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)'s 2026-10-23 revision.

```mermaid
flowchart TD
    A["Core needs rail behaviour"] --> B{"adapter.capabilities()"}
    B -->|"flow = Push"| C["confirm requires a payer MSISDN<br/>intent goes processing"]
    B -->|"flow = Redirect"| D["confirm requires a return_url<br/>intent goes requires_action"]
    B -->|"supports_refunds = false"| E["refund refused, no rail branch"]
    B -->|"supports_account_holder_lookup = false"| F["lookup refused with a 400"]
    X["if provider == mtn_momo"] -.->|"a defect outside adapters"| G["fix the port, not the caller"]
```

### `Unsupported` is a claim about the rail; `NotImplemented` is an admission about vpay

Two different errors mean "this will not work", and the difference is the point:

- **`ProviderError::Unsupported`** — the rail has no such API. It is a permanent
  capability answer. Orange's account-holder lookup is this:
  `supports_account_holder_lookup: false` and the port's default.
- **`ProviderError::NotImplemented("…")`** — the rail _does_ have the API and
  vpay has not written the call. Such a rail declares the capability `true`
  anyway and overrides the method with a named token, which
  `cargo xtask verify-status` requires to be listed in vpay's status page.
  `orange_money::refund` and `notchpay::refund` are the two such tokens in
  <Release />.

A rail leaving that list says nothing about whether its written call has ever
been made. `mtn_momo::refund` left it on 2026-09-15 when the Disbursements call
was written — and that call has **never been made against MTN** (see
[MTN MoMo](/rails/mtn-momo-operations#refunds-via-disbursements)).

## Callbacks are hints

MTN and Orange do not sign their notifications or send a shared secret, so
anyone who can reach their callback URLs can post anything to them. Notch Pay
signs its webhooks, and since v0.12.0 vpay checks that signature
(`verify_callback`, [RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)).
Either way, vpay's answer is that a callback is only ever a _hint to look
sooner_:

1. `parse_callback` extracts identifiers and nothing else — the body's `status`
   field is not read.
2. The route finds the charge those identifiers name, then asks the adapter's
   `verify_callback` whether the callback is the rail's. An `Invalid` or
   `Unavailable` verdict stops here: the same `202`, nothing enqueued.
3. Otherwise `POST /provider/{code}/callback` uses the identifiers only to
   bring the charge's `poll_charge` job forward, enqueueing it first if none is
   queued. It never writes charge or intent state, and it discards any key
   material the adapter extracted.
4. The worker then runs the **authenticated** `query_status` — and that is what
   settles the charge.

A verified signature changes nothing about step 4. What the check buys is that
an anonymous POST stops pulling a signing rail's polls forward. On Notch Pay
the signature is a hex HMAC-SHA256 of the raw body under the account's Hash
Key, in `x-notch-signature`, compared in constant time; the key is the rail's
`credentials.callback_signing_secret`, with an optional `_previous` for a
rotation. With no secret configured the verdict is `NoSecret` and the poll is
pulled forward as before, and a livemode deployment refuses to boot that way
unless it says `callbacks: { verify: off }`. A rail that declares a check but
keeps the default `NotChecked` is answered `Unavailable` by the route, so a
missing check fails closed. Every verdict is counted on
`vpay_provider_callbacks_total{provider,verdict}`. The check is proven against
WireMock and a real Postgres, and on 2026-10-24 it answered `Verified` for four
real Notch Pay webhooks that a dashboard-registered capture endpoint recorded,
run offline over the recorded requests: they confirmed the signature is over
the raw body ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)).
**No Notch Pay webhook has reached a running vpay's route.**

```mermaid
sequenceDiagram
    autonumber
    participant Rail as Rail (MTN, Orange or Notch Pay)
    participant CB as vpay-api callback route
    participant Ad as Adapter
    participant Jobs as jobs table
    participant W as vpay worker
    Rail->>CB: POST /provider/{code}/callback (headers, raw body)
    CB->>Ad: parse_callback(body)
    Ad-->>CB: CallbackRef (identifiers only, never a status)
    CB->>Ad: verify_callback(headers, raw body, charge)
    Ad-->>CB: CallbackVerdict (Invalid or Unavailable stops here, still 202)
    CB->>Jobs: pull poll_charge forward (floor 10 s)
    CB-->>Rail: 202 (same answer whether or not the charge exists)
    Note over CB,Jobs: No charge or intent state is written here
    W->>Jobs: claim poll_charge
    W->>Ad: query_status(charge, config)
    Ad->>Rail: authenticated status query
    Rail-->>Ad: status
    Ad-->>W: ChargeStatus
    W->>W: settle the charge and intent in one transaction
```

The route answers the same `202` for a reference it does not recognise as for
one it does, so it is not an oracle for "does this charge exist". That is the
whole reason, and it does not lean on any rail retrying: MTN's own documentation
says it sends a callback once, has no retry mechanism and recommends polling; no
official Orange source says either way; and Notch Pay's reference asks for a
`200` so that it does not retry, so whether vpay's `202` counts as delivered
there is an open question
([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md) § 12, item
12). A callback a rail sends and vpay misses costs latency, because the poll
ladder reads the charge anyway. A body the adapter cannot parse is a `400`; an
unknown rail code is a `404`. The route mounts `POST` only, and whether MTN
sends its callbacks as `POST` or `PUT` is open (see
[MTN MoMo](/rails/mtn-momo)).

::: warning The callback route has no rate limit
A job already due within ten seconds (the poll ladder's first rung) is left
alone, but a charge parked further out is brought forward by every callback. A
caller who knows a live charge's reference can therefore hold it at roughly one
authenticated status query per worker claim. vpay's own docs state there is **no
rate limit**, per charge or per source. Since v0.12.0 that caller needs a valid
signature on Notch Pay when the deployment holds its signing secret; on MTN and
Orange, which sign nothing, it needs only the reference.
:::
