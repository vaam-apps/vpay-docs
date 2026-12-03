---
title: The provider port
description:
  How vpay keeps every payment rail behind one trait, why the core branches on
  capability values and never on a rail's name, and why a callback can never
  move money, even one whose signature checks out.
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

# The provider port

vpay's core decides what a payment _means_ — its lifecycle, its ledger, its
reconciliation, its failure vocabulary. An **adapter** decides how to say that
on one rail's wire. Between the two sits a single Rust trait, `ProviderAdapter`,
in `backends/crates/vpay-provider`. Everything rail-specific lives behind it, so
adding a rail is meant to be an adapter crate and some configuration, not a
change to the core. <Release /> ships three: `mtn_momo`, `orange_money` and,
new in v0.9.0, `notchpay`.

The rule that keeps it honest is mechanical and greppable: if
`if provider == "mtn_momo"` appears anywhere outside an adapter crate, the port
is wrong — fix the port, not the caller
([ADR-0002](vpay:docs/adr/0002-provider-port.md)).

Agents working on an adapter or on the port itself should load
[vpay-provider-adapters](skill:vpay-provider-adapters).

![Push rail versus redirect rail: on MTN the payer enters a PIN on their handset and the intent goes processing; on Orange the payer is redirected to Orange's page and the intent goes requires_action](/images/rails.svg){.diagram}

This page continues on [The provider port: capabilities and callbacks](/rails/provider-port-capabilities) and [The provider port: stub rails and new rails](/rails/provider-port-rails).

## The shape of the port

The HTTP layer only ever holds adapters as `Box<dyn ProviderAdapter>` — trait
objects whose concrete type it cannot name. That is what makes a rail-name
branch structurally awkward outside an adapter crate. Every shipping adapter is
additionally wrapped in `vpay_provider::Measured`, a decorator that records
`vpay_provider_requests_total` per port call.

```mermaid
classDiagram
    class ProviderAdapter {
        <<trait>>
        +code() str
        +capabilities() Capabilities
        +payer_fields() PayerField[]
        +accepted_exposure() AcceptedExposure
        +prepare(charge, config, prior) RefExtra
        +submit(charge, config) Submitted
        +query_status(charge, config) ChargeStatus
        +parse_callback(body) CallbackRef
        +verify_callback(request, charge, config) CallbackVerdict
        +parse_destination(raw) RefundTarget
        +refund(charge, amount, destination, config) Refunded
        +account_holder_name(msisdn, config) AccountHolder
        +ensure_callback_endpoint(check, config) EndpointReport
        +default_callback_registration() CallbackRegistrationDefault
    }
    class Capabilities {
        flow Push or Redirect
        supports_refunds
        supports_partial_refunds
        delivers_callbacks
        requires_ip_allowlist
        supports_account_holder_lookup
        refund_destination Origin or Required
        callback_url_mode PerRequest or Registered
        submit_steps One or PrepareThenSubmit
        method_types
        callback_check None, BodyToken or Signature
    }
    class Measured {
        wraps every shipping adapter
        emits vpay_provider_requests_total
    }
    class MtnMomo {
        vpay-adapter-mtn-momo
        flow Push
    }
    class OrangeMoney {
        vpay-adapter-orange-money
        flow Redirect
    }
    class NotchPay {
        vpay-adapter-notchpay
        flow Push
    }
    ProviderAdapter ..> Capabilities : declares
    MtnMomo ..|> ProviderAdapter
    OrangeMoney ..|> ProviderAdapter
    NotchPay ..|> ProviderAdapter
    Measured ..|> ProviderAdapter
    Measured o-- ProviderAdapter : inner
```

### The operations

| Method                          | What it promises                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prepare`                       | Optional, since v0.11.0. Called only on a rail declaring `submit_steps: PrepareThenSubmit`, before `submit`, and told whether any `submit` was ever made for the charge. It creates the payment on the rail **without prompting anyone** and returns the reference the rail will be addressed by, which the core commits on the charge before it writes the `submit` row ([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md), accepted). Defaults to `ProviderError::Unsupported`; only `notchpay` overrides it.         |
| `submit`                        | Ask the rail to take a payment. **Idempotent on `reference_id`**: a duplicate submission must answer `Submitted`, never an error, which is what makes a same-reference retry after a crash safe. A redirect rail returns its `redirect_url` and its key material (`ref_extra`) in the same value, so a caller cannot hold one without the other.                                                                                                                                                                                                               |
| `query_status`                  | The authoritative read, and the only thing that moves money. Takes the whole charge, because some rails need the amount and their own token. Must keep working indefinitely.                                                                                                                                                                                                                                                                                                                                                                                   |
| `parse_callback`                | Turns a notification body into **identifiers only — never a status**. Deliberately synchronous, so it cannot make a network call and cannot smuggle a status out of an unauthenticated request.                                                                                                                                                                                                                                                                                                                                                                |
| `verify_callback`               | Optional, since v0.12.0. Handed the request's headers and **raw** body, the charge the identifiers matched and the rail's config, it answers whether the callback is the rail's: `Verified`, `VerifiedPrevious` (the previous signing secret matched), `Invalid`, `NotChecked`, `NoSecret` or `Unavailable` — a verdict, never an error. It decides **only** whether the charge's poll is pulled forward; even `Verified` moves no money. Defaults to `NotChecked`; only `notchpay` overrides it ([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)). |
| `parse_destination`             | Optional. Reads the adapter's own `destination[<rail_code>][…]` sub-map from a refund request into a `RefundTarget`. The core strips the rail code and interprets nothing inside.                                                                                                                                                                                                                                                                                                                                                                              |
| `refund`                        | Optional, gated by `supports_refunds`. Answers `Refunded` — which carries `fee: Option<Money>` rather than a redirect URL. The default body is `ProviderError::Unsupported`.                                                                                                                                                                                                                                                                                                                                                                                   |
| `account_holder_name`           | Optional, gated by `supports_account_holder_lookup`. Defaults to `ProviderError::Unsupported`. See [account-holder lookup](/rails/account-holder-lookup).                                                                                                                                                                                                                                                                                                                                                                                                      |
| `ensure_callback_endpoint`      | Optional, since v0.11.0. Called only on a rail declaring `callback_url_mode: Registered` whose registration is switched on, by the worker's `ensure_callbacks` pass and by `vpay-server callbacks ensure`, under a database lock. Lists the account's webhook endpoints and creates vpay's at most once when asked to write. **It never modifies or deletes an endpoint.** Defaults to `ProviderError::Unsupported`; only `notchpay` overrides it ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)).                                        |
| `default_callback_registration` | Optional, since v0.12.0. What the registration pass does on this rail when the deployment leaves `providers[].callbacks.register` unset: `Ensure` (the default) or `Off`. An explicit setting always wins. `notchpay` answers `Off`, so vpay asks a Notch Pay account nothing unless the deployment says `register: ensure` or `check` ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)).                                                                                                                                                   |
| `payer_fields`                  | Optional. What a payer must fill in before this rail can be confirmed. The one declaration drives both the rail spec the checkout page renders and the confirm-time validation of `payment_method_data[<code>][…]`, so the two cannot drift. Defaults to none, which is right for a redirect rail; `mtn_momo` declares its MSISDN.                                                                                                                                                                                                                             |
| `code`                          | The stable rail code, equal to its `payment_method_types` value.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `capabilities`                  | A static declaration the core reads instead of special-casing a rail.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `accepted_exposure`             | Optional, `None` by default. What the key a rail's status read accepts lets someone other than vpay do, on a rail admitted under [ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md). Boot logs it at `WARN`, naming the credential and never its value. Only `notchpay` declares one.                                                                                                                                                                                                                                          |

The six network methods (`prepare`, `submit`, `query_status`, `refund`,
`account_holder_name` and `ensure_callback_endpoint`) are `async` via
`#[async_trait]` (a native `async fn`
would not be dyn-safe), and so is `verify_callback`, which reaches no rail
today: it is `async` for a future check that must fetch something, such as
PayPal's certificate. That makes fourteen methods in all. `ProviderConfig` carries `base_url`, `callback_url`,
`currency`, `settings`, `credentials` and two deadlines, `connect_timeout` and
`request_timeout` — on the config rather than the HTTP client, because one
`reqwest::Client` is shared by every rail.

### What every rail call inherits

All outbound rail traffic goes through `vpay_provider::http`, so every adapter
shares the same refusals: redirects are returned rather than followed, proxy
environment variables are ignored, and response bodies are capped at 256 KiB.
None of these is rail-specific, which is why they live in the port crate.

The same crate owns `http::path_segment`, the one helper an adapter calls before
it puts a value it did not write, such as a payer's number or a reference, into
a rail's URL path. It percent-encodes the value, and since v0.9.0 it also
**refuses an empty or all-dots value** before anything is sent. Escaping alone
could not stop `.` and `..`, which would move a request to another endpoint
under vpay's own credentials. No `/v1` route reaches the refusal with a
caller's value: `/v1` admits only digits for MTN's number, and since v0.9.1
`notchpay` addresses a payment by the `trx.…` reference Notch Pay's own
initialize answer returned, which the `vpay-notchpay` client puts in the path
through the same helper. The merchant SDKs refuse the same values for the ids
they put in `/v1` paths, since v0.9.1 (see [Node.js](/sdks/nodejs-errors#errors) and
[Rust](/sdks/rust#errors)).

## Status in this release

| Part                                               | Status                   | Evidence                                                                                                                                                                                                                                                         |
| -------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The trait, capabilities and `Measured` decorator   | <Status s="built" />     | Implemented in `vpay-provider`; unit-tested                                                                                                                                                                                                                      |
| Shared conformance suite over all three rails      | <Status s="built" />     | Runs against real `wiremock/wiremock` containers                                                                                                                                                                                                                 |
| Callback route as a hint                           | <Status s="partial" />   | Built and tested; never called by a real rail; no rate limit. MTN's HTTP method and whether Orange's body carries `order_id` are open                                                                                                                            |
| `verify_callback` and `callback_check`             | <Status s="partial" />   | Notch Pay's signature check, the boot refusals and the verdict counter, against WireMock and a real Postgres; on 2026-10-24 the check answered `Verified`, offline, for four real sandbox webhooks. None has reached a running vpay's route                      |
| Orange `notif_token` comparison on callbacks       | <Status s="not-built" /> | Route discards the received token; the comparison is unbuilt                                                                                                                                                                                                     |
| MTN charge path over the port                      | <Status s="partial" />   | Over seven sandbox payments succeeded on 2026-09-15                                                                                                                                                                                                              |
| Orange over the port                               | <Status s="unproven" />  | WireMock only; Orange has never been called                                                                                                                                                                                                                      |
| Notch Pay over the port                            | <Status s="partial" />   | Six payments through the adapter against Notch Pay's real sandbox on 2026-10-21 and -22, on the one-call build; WireMock otherwise; production never called. See [Notch Pay](/rails/notchpay)                                                                    |
| `prepare` and `submit_steps`                       | <Status s="unproven" />  | Conformance census plus every submit case driven through `prepare` on `notchpay`, and against WireMock and a real Postgres. Notch Pay's sandbox answered the two calls as designed when a probe made them; vpay itself has never run the split against Notch Pay |
| `ensure_callback_endpoint` and `callback_url_mode` | <Status s="unproven" />  | Two conformance rules over all three rails; integration cases against a WireMock Notch Pay; never against a real Notch Pay account by vpay. Off by default on `notchpay` since v0.12.0                                                                           |
| `method_types` and `ChargeRef::method_type`        | <Status s="unproven" />  | Conformance pins each rail's set; routing and Notch Pay's `cm.mtn` and `cm.orange` channels proven against WireMock and a real Postgres; the per-network channels never sent by vpay to Notch Pay                                                                |
| `NeedsReconciliation`                              | <Status s="partial" />   | Raised and escalated against WireMock and a real Postgres; no real Notch Pay charge has reached `unresolved` through it                                                                                                                                          |
| `accepted_exposure` and its boot warning           | <Status s="built" />     | Declared by `notchpay` only; forwarded by `Measured`; logged at every boot                                                                                                                                                                                       |
| `refund` through the port                          | <Status s="unproven" />  | MTN written and never called; Orange and Notch Pay are `NotImplemented`; nothing settles a `pending` refund — the port has no refund status read                                                                                                                 |
| 401 → re-mint → retry                              | <Status s="unproven" />  | No mapping exercises it on either rail                                                                                                                                                                                                                           |

The full, dated record is in vpay's
[provider-port flow § Status](vpay:docs/flows/provider-port.md#status).

## Go deeper

- [The provider port flow](vpay:docs/flows/provider-port.md) — the full
  interface table and every capability decision
- [ADR-0002: rails live behind a port](vpay:docs/adr/0002-provider-port.md)
- [ADR-0006: no test doubles in shipping processes](vpay:docs/adr/0006-no-mocks-in-main-processes.md)
- [Rails reference](vpay:docs/reference/rails.md) — per-adapter implementation
  notes, the callback URL contract
- [Payment lifecycle](/payments/lifecycle),
  [the reconciler](/payments/reconciler) and [Notch Pay](/rails/notchpay) on
  this site
- Skill: [vpay-provider-adapters](skill:vpay-provider-adapters)
