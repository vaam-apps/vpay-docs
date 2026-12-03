---
title: Sandbox evidence and the road to an MVP
description: What vpay's real sandbox runs proved, and what would make vpay a minimum viable product.
status: partial
sources:
  - README.md
  - docs/status.md
  - docs/status/mvp.md
  - docs/status/backend.md
  - docs/status/frontend.md
  - docs/status/infrastructure.md
  - docs/status/mobile-tauri-plugin.md
  - docs/status/providers.md
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-24-rail-on-v1.md
  - docs/status/verification/2026-10-24-refund-by-method-type.md
skills:
  - vpay-docs-status
  - vpay
---

# Sandbox evidence and the road to an MVP

Part of [What works today](/guide/status).

## Real sandbox evidence {#the-one-real-rail-call}

Over seven EUR `mtn_momo` payments succeeded against **MTN's real sandbox**
during testing on 2026-09-15. The first recorded intent,
`pi_xxd2xj1e914e16c6m63gezag`, reached `succeeded` after the worker's
authenticated status query reported its charge paid.

Valantine Suh (@Valsuh45), who performed the tests, confirmed the corrected
count on 2026-10-20; vpay's record had reported one payment, and until later the
same day it named the maintainer as the tester. This corrects the historical
testing evidence summarized here; it does not describe a new test run.

On 2026-10-21 vpay itself (server, worker and Postgres, `livemode=false`, test
keys) took three test-mode payments through its [Notch Pay](/rails/notchpay)
adapter to **Notch Pay's real sandbox**, at Notch Pay's documented sandbox
outcome numbers
([the run](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)):

- 210 XAF reached `succeeded` on the worker's status read, with a 210 XAF
  capture posted to the ledger.
- 220 XAF reached `failed`, and the intent went back to
  `requires_payment_method`.
- 230 XAF was read `complete` by Notch Pay for less than its amount. vpay
  refused every read after the first as `Malformed`, so the charge was never a
  success and was still `pending` 15 minutes later. Its escalation to
  `unresolved` was not observed. Since v0.11.0 that answer escalates the
  charge to `unresolved` on the first such read, which is proven against
  WireMock and a real Postgres and has not been run against Notch Pay.

On 2026-10-22 the same stack took Notch Pay's other three outcome numbers
through
([the run](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)):

- 240 XAF, the MTN timeout number, failed `payer_timeout`.
- 250 XAF, the MTN canceled number, failed `payer_declined`.
- 260 XAF, Notch Pay's **Orange** success number, reached `succeeded` with a
  260 XAF capture. That is an Orange payer through Notch Pay's push; Orange's
  own API, behind the `orange_money` adapter, is still untouched.

The same day vpay's sandbox probe asked Notch Pay's `POST /refunds` four times,
and each answer was `403` with nothing refunded
([the probe](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md)).
All six payments ran the one-call build. Since v0.11.0 vpay splits Notch Pay's
push into two calls with a commit between them, and vpay has not run that
split against Notch Pay.

On 2026-10-23 the probe, not vpay, measured what v0.12.0 builds on
([the session](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)):

- Notch Pay's side of the two-call split: a payment initialized and never
  processed waited `pending` for at least an hour, and one processed 300 s
  after its initialize completed.
- MTN's five outcome numbers on `cm.mtn` and Orange's five on `cm.orange` read
  what they read on `cm.mobile`, and a number from the other network was
  refused with a `422`.
- A webhook endpoint created through Notch Pay's API delivered nothing. That
  is why v0.12.0 leaves a Notch Pay account's webhook endpoints alone unless
  told otherwise. (Its listing shows `"url": null`, but so does every
  endpoint's, a working one included.)

On 2026-10-24 the probe recorded Notch Pay's first webhooks
([the session](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)):
four, for two sandbox payments, delivered to a capture endpoint the maintainer
registered in Notch Pay's dashboard. Each was signed over the raw body, as
vpay checks, and vpay's check verified all four offline. They name the event
under `event`, which vpay could not parse until v0.13.0. None went through a
running vpay.

The limits remain:

> No real payer, no production rail, and no rail other than the MTN and Notch
> Pay sandboxes are on record as touched.

Concretely:

- The MTN payer number was an MTN-sandbox test MSISDN that the sandbox settles
  by itself. No handset was prompted and **no money moved**. Notch Pay's payer
  numbers were its documented sandbox outcome numbers, not real payers.
- **Orange's redirect rail has never been called.** One Orange sandbox number
  has been run through vpay on Notch Pay, which prompts the payer the way MTN's
  does.
- **Notch Pay's production has never been called**, no live key has been used,
  **no webhook from Notch Pay has reached a running vpay**, and vpay has never
  registered a webhook endpoint on a real Notch Pay account. vpay checks Notch
  Pay's callback signature since v0.12.0: through its route only on stub
  deliveries, and offline on the four real sandbox webhooks of 2026-10-24.
- **No webhook has ever reached a merchant endpoint** outside the repository.
- **No rail has ever refunded anything.** MTN's Disbursements product, which is
  what an MTN refund is, has never been called. `orange_money::refund` is
  `NotImplemented`, and so is `notchpay::refund`; Notch Pay's sandbox answered
  `403` to the probe's refunds.
- **No cluster run is on record.** The owner reported live testing on some
  clusters on 2026-10-21, but no result from it is recorded at <Release />.
- **Every sandbox run predates <Release />'s signed `/v1`.** The MTN and Notch
  Pay payments above authenticated with the bearer token `/v1` took then. Both
  runbooks now generate the signing keys, and neither has been re-run through
  the signed transport.

```mermaid
flowchart TD
    Q{"Has it met a real rail?"}
    Q --> A["MTN MoMo charge<br/>(submit + status query)"]
    Q --> B["MTN MoMo refund<br/>(Disbursements transfer)"]
    Q --> C["Orange Money<br/>(every call)"]
    Q --> N["Notch Pay charge<br/>(submit + status query)"]
    Q --> NR["Notch Pay refund"]
    Q --> D["Rail callback<br/>POST /provider/{code}/callback"]
    Q --> E["Webhook to a merchant"]
    A --> A1["Over seven successful MTN sandbox payments,<br/>2026-09-15; test MSISDN, no money moved"]
    B --> B1["No: written, WireMock-proven,<br/>product never called"]
    C --> C1["No: WireMock only"]
    N --> N1["Sandbox only: six test-mode payments,<br/>2026-10-21 and -22; never production"]
    NR --> NR1["No: a NotImplemented token;<br/>the sandbox answered 403"]
    D --> D1["No: WireMock only"]
    E --> E1["No: receivers on the compose network only"]
```

## What would make it an MVP

vpay keeps a list of eight conditions it must meet before it can call itself an
MVP. Two are met.

```mermaid
pie showData
    title MVP conditions
    "Met" : 2
    "Not met" : 6
```

| #   | Condition                                                                         | Status                  | Why                                                                                                                                                                       |
| --- | --------------------------------------------------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Database schema and migrations, with the `one_charge_per_intent` unique index     | <Status s="built" />    | The index exists, and a test proves the database rejects a second charge                                                                                                  |
| 2   | Both adapters making real HTTP calls and passing the shared conformance suite     | <Status s="unproven" /> | The literal words are met, with no `#[ignore]`s. But every conformance case talks to a WireMock container, and Orange has never been called                               |
| 3   | The worker's job loop, poll ladder and reconciler, with crash tests               | <Status s="partial" />  | Built and tested, including real `SIGKILL` tests for two of three kill points. One kill point is simulated, and the rail is still a stub                                  |
| 4   | `/v1/payment_intents` create and confirm, form-encoded, idempotent, authenticated | <Status s="partial" />  | Works end to end, and the worker settles it. What decides the item is that the rail is a stub                                                                             |
| 5   | Signed webhooks with the two-step outbox                                          | <Status s="partial" />  | Real and SSRF-guarded, but no merchant endpoint has ever been POSTed to, and the long retry rungs have never elapsed                                                      |
| 6   | `just test-e2e` green against the compose stack                                   | <Status s="built" />    | Green, with four Cypress specs. The rails behind them are WireMock hosts                                                                                                  |
| 7   | `/dash/v1` login end to end: issue a token, verify it, rotate a signing key       | <Status s="partial" />  | Staff sign-in, served under `human_login`, works against a real Postgres and in a real browser. Key rotation is restart-based and has never been observed on a deployment |
| 8   | A hosted payment page, in an iframe version and a fully hosted version            | <Status s="partial" />  | Both pages are built and driven by a real browser, but they are not ready for production. Stub rails, and no browser has been observed enforcing `frame-ancestors`        |

Items 2, 3, 4, 5 and 8 remain open: beyond the MTN and Notch Pay sandbox
testing, the rail evidence is still stub-based, and every webhook receiver has
been a stub. Sandbox payments to test numbers do not prove these broader
conditions: no money moved, and Orange has never been called.
