---
title: What is vpay
description:
  What vpay is meant to be, who it is for, why its two mobile-money rails behave
  so differently, and how the system is put together.
status: partial
sources:
  - README.md
  - AGENTS.md
  - docs/adr/0002-provider-port.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
  - docs/flows/payment-lifecycle.md
  - docs/flows/adapter-notchpay.md
  - docs/status.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/api/README.md
  - docs/rfc/0014-verifying-rail-callbacks.md
skills:
  - vpay
  - vpay-provider-adapters
---

# What is vpay

vpay is meant to be a small, provider-agnostic payment gateway for Cameroon and
Central Africa. Merchants integrate it the way they would integrate Stripe, with
the same object model, the same idempotency semantics and the same webhook
signature scheme. Underneath, it talks to mobile-money rails that behave nothing
like cards. MTN MoMo and Orange Money were the first two adapters, and
vpay v0.9.0 added a third, [Notch Pay](/rails/notchpay), an aggregator
that collects both networks through one account. None of them defines the
architecture.

::: warning vpay is in live testing
vpay is no longer a scaffold. Its maintainers are testing it for live use on
some clusters (the owner's statement, 2026-10-21); it is not yet generally
available. No result from those tests is recorded at <Release />. Apart from
over seven successful MTN **sandbox** payments on 2026-09-15 and six
test-mode payments through Notch Pay's **sandbox** on 2026-10-21 and -22, its
recorded payment evidence comes from WireMock stubs. Check a feature's status before
relying on it. See [What works today](/guide/status).
:::

![System overview: a merchant, the vpay-server serve and worker modes, Postgres, the two rails, the checkout page, the dashboard and outbound webhooks](/images/architecture.svg){.diagram}

## Who it is for

| Reader                   | What vpay offers them                                                                                                                                                                        |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A merchant developer** | A Stripe-shaped `/v1` API (PaymentIntents, Checkout Sessions, Customers, Invoices, Events, Refunds), two merchant SDKs, a browser client and a hosted payment page                           |
| **An operator**          | One static binary in a `FROM scratch` image, configured entirely by YAML in git ([ADR-0003](vpay:docs/adr/0003-yaml-configuration.md)), with a dashboard that observes and never administers |
| **A contributor**        | A repository that enforces its own honesty rules with build gates, so that what it says about itself stays checkable                                                                         |

## Two rails, two very different payer journeys

Card payments have one shape. Mobile money has at least two, and vpay's core
picks between them using a **capability value** (`flow`), never a rail name.

![Push rail vs redirect rail: on MTN the payer enters a PIN on their handset and the intent goes to processing; on Orange the payer is redirected to Orange's page and the intent goes to requires_action](/images/rails.svg){.diagram}

|                                          | **MTN MoMo** (`push`)           | **Orange Money** (`redirect`)         |
| ---------------------------------------- | ------------------------------- | ------------------------------------- |
| How the payer acts                       | Enters a PIN on their handset   | Is redirected to Orange's hosted page |
| Intent status after `confirm`            | `processing`                    | `requires_action`                     |
| Who holds the payer's identifier         | vpay (it is an input to submit) | The rail. vpay may never learn it     |
| **Can the payer act before vpay saves?** | **Yes**                         | **No**                                |

Notch Pay is a push rail too: its payer approves a prompt on their handset, so
it follows the MTN column. It differs on one point that matters for crash
safety: Notch Pay's reference exists only in its own answer, so vpay cannot
save it before asking for it. Since v0.11.0 vpay asks in two calls: the first
creates the payment and prompts nobody, vpay commits the reference it
returns, and only then does the second call prompt the payer
([crash safety](/payments/crash-safety-other-rails#two-step-push-rails-notch-pay-commit-the-rail-s-reference-before-the-prompt)).
vpay has run that split against WireMock only; Notch Pay's side of it was
measured through vpay's probe on 2026-10-23. Until v0.11.0 one call did both,
and a crash between the prompt and the commit left a payment vpay could not
read.

Since v0.12.0 a merchant need not pick the rail at all. An intent may name the
payer's network, `mtn_wallet` or `orange_wallet`, and vpay ranks the enabled
rails that serve it and charges the first. Orange's network is served by two
rails with different journeys, `orange_money` (redirect) and Notch Pay (push),
so which column applies is decided by the rail the ranking picks, and a
merchant's server confirming one must pin a rail to know which fields to send.
Once a charge exists, the intent names the rail the ranking picked, as
`payment_method_details`, since v0.14.0.
The ranking's formula is provisional: one weight the operator configures per rail
([Merchant API](vpay:docs/api/README.md)).

The last row matters more than the others. On a push rail the payer's phone
starts buzzing as soon as vpay calls MTN, so vpay must save the reference
**before** it makes the call. On a redirect rail the payer cannot do anything
until vpay hands over a URL, so vpay must save Orange's token **before** it
redirects. That is why [crash safety](/payments/crash-safety) has two
enforcement points instead of one.

```mermaid
flowchart LR
    C["POST /v1/payment_intents/{id}/confirm"] --> F{"capability: flow"}
    F -->|push| P["persist reference,<br/>then call the rail"]
    P --> PR["processing<br/>payer enters PIN on handset"]
    F -->|redirect| R["call the rail,<br/>persist its token"]
    R --> RA["requires_action<br/>next_action.redirect_to_url"]
    PR --> W["vpay-server worker polls<br/>the authenticated status query"]
    RA --> W
    W --> T["succeeded, or back to<br/>requires_payment_method"]
```

## A Stripe-shaped API, and where the comparison breaks

The object model, the idempotency semantics and the webhook signature are all
copied from Stripe on purpose, so that a merchant's existing knowledge and code
carry over. The comparison breaks in three places:

1. **Authentication.** This is the big one. `/v1` accepts no
   `sk_live_`/`sk_test_` API key. Since <Release /> every call is a **signed
   message** (COSE_Sign1, Ed25519) and every answer is one signed by vpay. Each
   merchant is a statically registered client that holds its own signing key,
   vpay stores only the public half, in YAML, and every merchant pins vpay's
   response keys ([ADR-0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md)).
   A deployment may also accept a bearer token from OAuth2 `client_credentials`
   plus `private_key_jwt` beside it: which ways in it has is its own
   configuration, `auth.methods`
   ([ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)).
   The official `stripe` package can still reach vpay:
   `@vaam-apps/vpay-sdk/stripe` supplies a `config.httpClient` that seals each
   request and opens each answer. See [Signed requests](/api/signed-requests),
   [Authentication](/api/authentication) and
   [Stripe compatibility](/api/stripe-compat).
2. **Idempotency is required.** Every `POST` must carry an `Idempotency-Key`.
   Stripe makes the key optional.
3. **A retry is a new PaymentIntent.** An intent can have only one charge, ever
   ([One charge per intent](/guide/concepts#one-charge-per-intent)).

## The shape of the system

vpay ships as **one binary**, `vpay-server`, with several modes. With no
subcommand it serves the API. `vpay-server worker` runs the job loop. The job
loop polls rails, settles charges, delivers webhooks and escalates stuck
payments. `vpay-server staff add` creates a dashboard account, and
`staff pair-key` and `staff revoke-key` attach and end a console key. Both of the
long-running modes share one Postgres database.

```mermaid
flowchart LR
    M["Merchant backend<br/>(SDK or stripe-node)"] -->|"/v1 (signed messages)"| S
    B["Payer's browser<br/>(checkout page, stripe-js)"] -->|"/v1/browser (pk + client_secret)"| S
    ST["Staff"] -->|"/dash/v1 (console key or staff session)"| S
    RL["Rail"] -.->|"POST /provider/{code}/callback<br/>never called by any rail"| S
    S["vpay-server (serve)"] --> DB[("Postgres")]
    WK["vpay-server worker"] --> DB
    S -->|"submit on confirm"| RL
    WK -->|"authenticated status query"| RL
    WK -->|"signed webhooks"| M
```

| Surface                          | Who calls it                                                                                 | Today                                                                                                                                                                                                                                                                          |
| -------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `/v1`                            | A merchant's server, signing every call; a bearer token too where `auth.methods` permits it  | Payment intents, checkout sessions, customers, invoices, events, refunds, account holders                                                                                                                                                                                      |
| `/v1/browser`                    | A payer's page, with a publishable key and the intent's `client_secret`                      | Built, and walked by a real browser against stub rails                                                                                                                                                                                                                         |
| `POST /provider/{code}/callback` | A rail (callbacks are hints only)                                                            | Proven against WireMock. **No rail has ever called it**. Since v0.12.0 it checks Notch Pay's signature, where its Hash Key is configured, before a callback may pull a poll forward; since v0.13.0 it reads the event name under `event`, as Notch Pay's real webhooks send it |
| `/dash/v1`                       | A client signing with a paired console key, or a staff session where `human_login` is served | Read routes, and staff sign-in where served. None of the dashboard writes ADR-0008 describes is built, and the dashboard app reads none of the read routes yet                                                                                                                 |
| `/mcp/v1`                        | A merchant's AI agent, with a bearer token for the MCP endpoint                              | Opt-in, a first slice: nine tools. See [MCP for agents](/api/mcp)                                                                                                                                                                                                              |

`GET /v1/balance` is not routed anywhere, and it answers an honest `404`. A
refund can be created, but a `201` does not mean money came back. Nothing in
vpay <Release /> settles a `pending` refund, and no rail has ever refunded anything.

### The two web apps and the SDKs

- **`frontends/apps/checkout`** is the payment page vpay serves, in hosted and
  embedded (iframe) modes. See [Hosted checkout](/checkout/hosted).
- **`frontends/apps/dashboard`** is where staff sign in. In <Release /> it shows
  an account page and no payments: the pages that read one merchant's records
  were deleted and are not rebuilt. It observes and does not administer
  ([ADR-0008](vpay:docs/adr/0008-dashboard-scope.md)). See
  [Dashboard](/dashboard/).
- **Merchant SDKs.** `sdks/rust` (`vpay-sdk`) and `sdks/nodejs`
  (`@vaam-apps/vpay-sdk`) are held to one capability matrix, and seal every
  call through one implementation. `sdks/stripe-js`
  (`@vaam-apps/vpay-stripe-js`) is the browser client for a payer's page.
  `sdks/stripe-compat` drives the official `stripe` package against a live
  stack. Most of `sdks/nodejs`'s own tests answer themselves through a
  `node:http` stub, but its two live suites (`invoices.live.test.ts` and
  `refunds.live.test.ts`) drive a real `vpay-server`, and CI's `e2e` job runs
  them. See [SDKs](/sdks/).
- **Payer-device plugins.** `sdks/flutter` (`vpay_checkout_flutter`) and
  `sdks/tauri` (`tauri-plugin-vpay-checkout`, since 2026-09-22) open vpay's
  hosted checkout page on the payer's device and learn the outcome by polling
  the intent, never by reading a URL. They are not merchant SDKs. **Neither is
  built or tested by `just ci`**, apart from the Tauri plugin's TypeScript
  half. See [Mobile checkout](/checkout/mobile) and
  [Tauri checkout](/checkout/tauri).

## The repository layout

```mermaid
flowchart TB
    subgraph BE["backends/"]
        CR["crates: vpay-core, -config, -db, -ledger,<br/>-provider, adapters, -notchpay, -api, -worker,<br/>-testkit, -wire"]
        AP["apps/vpay-server<br/>one musl binary, scratch image"]
        TS["tests: integration, conformance,<br/>webhook-receiver"]
    end
    subgraph FE["frontends/"]
        FA["apps: checkout, dashboard"]
        FP["packages: @vpay/tokens, @vpay/api-client,<br/>@vpay/config, @vpay/dash-client"]
        FT["tests/e2e (Cypress)"]
    end
    subgraph SD["sdks/"]
        SR["rust, nodejs"]
        SJ["stripe-js, stripe-compat"]
        SF["flutter, tauri<br/>payer-device plugins"]
    end
    EX["examples/<br/>merchant-demo, shop, checkout-browser, ..."]
    SC["schemas/vpay.cstack"]
    DP["deploy/helm/vpay<br/>no cluster run on record"]
    XT[".xtask/<br/>repo automation and verify gates"]
    DC["docs/<br/>adr, flows, runbooks, status.md, ..."]
    CR --> AP
    SR -->|"/v1"| AP
    FA -->|"/v1/browser, /dash/v1"| AP
```

The backend is Rust (edition 2024) with axum, sqlx and rustls only. It builds
static musl binaries into `FROM scratch` images with mimalloc. The frontend is
Next.js 15 and React 19 in strict TypeScript. `examples/shop` runs on Next 16.

## Two rules the repository enforces on itself

Both rules are wired into `just verify` and CI.

1. **No test doubles in shipping processes.** No mock, fake or stub may be
   reachable from `vpay-server` in any of its modes. A stub rail is a **WireMock
   host in configuration**, reached over HTTP exactly as a real rail would be
   ([ADR-0006](vpay:docs/adr/0006-no-mocks-in-main-processes.md)).
2. **Never claim a feature is done when it is not.** Code that has not been
   written returns `ProviderError::NotImplemented` and never fakes a success.
   Every such path must be declared in `docs/status.md`, and
   `cargo xtask verify-status` fails in both directions if the code and the page
   disagree.

Rails also stay behind the port. Code outside an adapter crate that branches on
a provider code, as in `if provider == "mtn_momo"`, is a defect
([ADR-0002](vpay:docs/adr/0002-provider-port.md),
[Provider port](/rails/provider-port)).

## Status in this release

| Part                                  | Status                   | Evidence                                                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------- | ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| End-to-end payment against stub rails | <Status s="partial" />   | `just demo` walks six payments on both rails. Every rail in those runs is a WireMock container                                                                                                                                                                                                                                                                                                                   |
| MTN MoMo charge path                  | <Status s="partial" />   | Over seven EUR sandbox payments succeeded on 2026-09-15, using a test number; no money moved                                                                                                                                                                                                                                                                                                                     |
| Orange Money                          | <Status s="unproven" />  | Wire calls proven against WireMock only. Orange has never been called                                                                                                                                                                                                                                                                                                                                            |
| Notch Pay                             | <Status s="partial" />   | New in v0.9.0. Six test-mode payments went through its sandbox on 2026-10-21 and -22: two succeeded, three failed with the mapped code, one read as paid short was never counted as a success. No webhook through vpay (four reached a capture endpoint registered in its dashboard on 2026-10-24, and verified offline), no refund (`notchpay::refund` is a token, and the sandbox answered `403`), no live key |
| Refunds                               | <Status s="unproven" />  | Routes exist. Nothing settles a `pending` refund, and no rail has ever refunded anything                                                                                                                                                                                                                                                                                                                         |
| A deployment                          | <Status s="not-built" /> | The Helm chart renders and is schema-validated. Cluster tests reported 2026-10-21; no result on record                                                                                                                                                                                                                                                                                                           |

See [What works today](/guide/status) for the full picture, and
[`docs/status.md`](vpay:docs/status.md) for the record.

## Go deeper

- [README.md](vpay:README.md): the project's own front page, including the `/v1`
  route table and the layout
- [AGENTS.md](vpay:AGENTS.md): the rules, the standards and the architecture
  rules every change follows
- [Payment lifecycle flow](vpay:docs/flows/payment-lifecycle.md): the two flow
  shapes and every state
- [ADR-0002](vpay:docs/adr/0002-provider-port.md) and
  [ADR-0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md): the port
  and merchant authentication (which superseded
  [ADR-0010](vpay:docs/adr/0010-merchant-auth-private-key-jwt.md) for `/v1`)
- Agents orienting in this repository should load the [vpay](skill:vpay) skill
  first. It routes to the rest.
