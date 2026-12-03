---
title: Notch Pay
description:
  How vpay's Notch Pay adapter collects MTN MoMo and Orange Money through one
  aggregator account, why it was admitted only after ADR-0031 amended the rules,
  the production risk that admission accepts, how its webhooks are checked,
  and what six payments in Notch Pay's real sandbox did and did not prove.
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

# Notch Pay

Notch Pay is an **aggregator**: one merchant account collects MTN MoMo and
Orange Money in Cameroon, through `cm.mtn` or `cm.orange` when the payer chose
a network, else through `cm.mobile`. In vpay it is the
`notchpay` rail, added in v0.9.0. It is a **push** rail, like MTN: the
payer is prompted on their own handset, the payment is addressed on Notch Pay
by **Notch Pay's own reference** (`trx.…`), and only the authenticated status
read moves money.

The adapter is `backends/crates/vpay-adapter-notchpay`, on a separate client
crate, `backends/crates/vpay-notchpay`. Its calls were transcribed from Notch
Pay's documentation and its `openapi.yaml` 2.1.0, then corrected on 2026-10-21
from what Notch Pay's sandbox answered.

::: danger Notch Pay's sandbox has been called through the adapter. Its production never has.
On 2026-10-21 Notch Pay's real sandbox answered RFC-0012's sandbox questions
through `vpay-notchpay`'s probe, **not through the adapter**
([verification](vpay:docs/status/verification/2026-10-21-notchpay-sandbox-run.md)).
It contradicted the adapter's addressing: process and read take Notch Pay's
`trx.…` reference, and vpay's own reference is a `404`. The adapter was fixed
the same day, in v0.9.1. **Six test-mode payments have since gone through vpay
itself** (server, worker and Postgres, `livemode=false`, test keys, the
maintainer's own machine), on Notch Pay's documented sandbox outcome numbers:

- **Step 5, 2026-10-21**
  ([verification](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)):
  an MTN success, an MTN "other failure", and an "insufficient funds" number
  that read `complete` for less than its amount and was refused, never a
  success.
- **Runbook B3b, 2026-10-22**
  ([verification](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)):
  an MTN timeout (`payer_timeout`), an MTN cancel by the payer
  (`payer_declined`), and an **Orange** success.

No real payer was prompted and no real money moved. **Still not proven:**

- Notch Pay's production, or any live key.
- A webhook through vpay: none has reached a running vpay. An endpoint the
  probe created through Notch Pay's API, at a public URL, received nothing; one
  the maintainer registered in the dashboard received four signed webhooks on
  2026-10-24, which vpay's signature check verified offline. vpay's own
  endpoint registration has never run against a real Notch Pay account.
- Any refund. `notchpay::refund` is `ProviderError::NotImplemented`, and the
  sandbox answered `403` to every `POST /refunds` the probe made.
- What changed on 2026-10-23, through vpay: the two-step submit, the channel
  that follows the payer's network, a wrong-network number as
  `invalid_payer`, the immediate escalation of an answer only a person can act
  on, and the signature check. Each is proven against a WireMock Notch Pay and
  a real Postgres, and vpay has sent none of them to Notch Pay. The probe
  measured Notch Pay's side of the two-step split and of the per-network
  channels that day, **not through vpay**
  ([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)).

The shared conformance suite's `notchpay` row still runs against a WireMock
stub, which proves the adapter against that stub and nothing about Notch Pay.
The rail is not wired into the compose, demo or e2e stacks:
`config/application.yml` carries its block **commented out**.
:::

Agents working on this adapter should load [vpay-notchpay](skill:vpay-notchpay).

This page continues on [Notch Pay: the push payment](/rails/notchpay-payment) and [Notch Pay: configuration and callbacks](/rails/notchpay-callbacks).

## Admitted under ADR-0031

[ADR-0029](/guide/decisions-by-area#architecture)'s third hard rule refused an adapter
to any provider whose status read accepts a publishable key. Notch Pay's
`GET /payments/{reference}` is documented as authenticated by the key Notch Pay
itself calls **public**. So `notchpay` does not pass that rule as written.

[ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md)
amended the rule on 2026-10-20, for every provider: such a read is admissible
when the deployment keeps the key server-side and meets six conditions.
`notchpay` is admitted under that amendment, and vpay's provider matrix says so
in its own words rather than "rule 3 passes".

| Condition                                          | How `notchpay` meets it                                                                                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Every secret is sent on every call              | The client sends `X-Grant: <private_key>` on every request                                                                                        |
| 2. Boot refuses a configuration without the secret | `REQUIRED_RAIL_KEYS` requires both `public_key` and `private_key`                                                                                 |
| 3. The exposure is written where an operator reads | The flow's "Production risks", and comments beside the keys in `config/application.yml`, `.env.example` and the Helm values                       |
| 4. The process says it too                         | `ProviderAdapter::accepted_exposure`, logged at `WARN` at every boot of `serve` and `worker`. In livemode, boot also needs an explicit acceptance |
| 5. Integrity is checked on the answer              | A success counts only for the charge's own amount and currency; anything else needs an operator (`NeedsReconciliation`)                           |
| 6. The written question stays open                 | The question to Notch Pay, whether the read can require the private key, is unanswered                                                            |

## The production risk

Whoever holds a merchant's Notch Pay **public key** can, on that merchant's
account and without vpay ever learning of it, read any payment, initialize a
payment, send a USSD prompt in the merchant's name to **any** phone number, and
cancel any pending payment, including one of vpay's. Since v0.9.1 a
`canceled` read is `payer_declined` (see [status mapping](/rails/notchpay-payment#status-mapping)), so
such a cancel arrives as a payer's decline: the read is evidence of a decline,
not proof of whose.

vpay keeps the key server-side and never hands it to a browser or an app. That
is all it can do. Notch Pay's own documentation calls public keys safe to put
in front-end code. **A merchant who does so has given every operation above to
anyone who loads that page.**

Every boot of a deployment that configures `notchpay` logs this risk at `WARN`;
in livemode the line opens with `LIVEMODE, REAL MONEY`, and it never prints a
key. **In livemode, boot refuses the rail until its block says
`settings.accept_public_key_exposure: true`.** Setting it is the operator's
written acceptance of the risk. It does not silence the warning.

The flow lists what else an operator takes on: a webhook is checked only where
the Hash Key is configured, and the check has never met one Notch Pay sent
([webhook signatures](/rails/notchpay-callbacks#webhook-signatures)); no Notch Pay page names a licence
or a regulator; the merchant agreement reserves the service to natural
persons; and Notch Pay's fraud system rejects some payments outright.

## Status in this release

| Part                                       | Status                   | Evidence                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------------ | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Submit and status read                     | <Status s="partial" />   | Six payments through the adapter against Notch Pay's real sandbox on 2026-10-21 and -22 (MTN and Orange outcome numbers, `cm.mobile`, XAF): two succeeded, three failed with the mapped code, one short collection was refused. The conformance suite's `notchpay` row is a WireMock stub                                                                   |
| Addressing by Notch Pay's `trx.…`          | <Status s="partial" />   | Met Notch Pay in all six runs: every charge held it after submit and every read by it was answered                                                                                                                                                                                                                                                          |
| The two-step submit (ADR-0032)             | <Status s="unproven" />  | Proven against WireMock and a real Postgres, each guard mutation-checked; vpay's two port calls have not met Notch Pay. The probe measured Notch Pay's side on 2026-10-23: an unprocessed payment stays `pending` for at least an hour, and a process 300 s late completes                                                                                  |
| A short collection is never a success      | <Status s="partial" />   | Refused on eleven reads of a real sandbox answer. Since 2026-10-23 it escalates to `unresolved` on the first such read, proven against WireMock and a real Postgres, not observed with Notch Pay                                                                                                                                                            |
| Callback registration (RFC-0013)           | <Status s="unproven" />  | `off` on this rail unless `register` says otherwise. Proven against WireMock and a real Postgres, including that an unset `register` asks the account nothing; never run against a real Notch Pay account. The probe's endpoint, created through the same API, received nothing; one registered in the dashboard delivers (2026-10-24)                      |
| Callback parsing                           | <Status s="partial" />   | Since v0.13.0 the adapter reads the event under `event`, as the four webhooks the sandbox delivered on 2026-10-24 name it; tests built from those bodies, mutation-checked. Before v0.13.0 it refused them. No webhook has reached a running vpay's route                                                                                                   |
| Boot rules and the exposure warning        | <Status s="built" />     | Tested in process, by running the real binary on a Notch Pay fixture configuration, and logged at every sandbox run's boot by both the server and the worker. The signing-secret rules are tested in process only                                                                                                                                           |
| Webhook signature check (RFC-0014)         | <Status s="partial" />   | The adapter's unit tests, the conformance case `a_forged_callback_is_refused_by_a_rail_that_checks`, and `a_webhook_the_rail_did_not_sign_moves_nothing_and_a_signed_one_settles` against WireMock and a real Postgres, each guard mutation-checked; on 2026-10-24, offline, `Verified` on four real sandbox webhooks. Never through a running vpay's route |
| `refund`                                   | <Status s="not-built" /> | `NotImplemented("notchpay::refund")`; the sandbox answered `403` to `POST /refunds`                                                                                                                                                                                                                                                                         |
| `cm.mtn` and `cm.orange` channels          | <Status s="unproven" />  | Chosen from the payer's network; proven against WireMock by the stub's request journal. vpay has not sent either to Notch Pay; the probe ran every outcome number on both on 2026-10-23                                                                                                                                                                     |
| A wrong-network number is `invalid_payer`  | <Status s="unproven" />  | Proven against WireMock by `notchpay_a_number_on_the_other_network_is_an_invalid_payer`, whose stub answers what the sandbox answered the probe; vpay has not sent such a number to Notch Pay                                                                                                                                                               |
| Production and a live key                  | <Status s="unproven" />  | Never called; a live key's prefix is a written question to Notch Pay                                                                                                                                                                                                                                                                                        |
| Wired into the compose, demo or e2e stacks | <Status s="not-built" /> | The block in `config/application.yml` is commented out. The real runs used the `notchpay-sandbox` profile on the maintainer's machine                                                                                                                                                                                                                       |

The runs are described in
[the runbook section](/operate/runbooks-self-hosted#test-notch-pay-against-its-sandbox):
Part A (the probe) and Part B (vpay itself, steps 5 and B3b). The probe's
2026-10-23 phases measured the two-step split and the per-network channels on
Notch Pay's side. None received a webhook. The probe's
`dashboard-deliveries` phase (runbook A8) recorded the first four on
2026-10-24, at a capture endpoint registered in the dashboard: they measured
the signature and found the `event` key.

Part B's runs predate <Release />'s signed `/v1`: `examples/merchant-node`
authenticated with the bearer token `/v1` took then. The runbook now generates
vpay's response keys and an Ed25519 signing key for the merchant, and no Part B
run through the signed transport is on record.

## Go deeper

- [Adapter: Notch Pay](vpay:docs/flows/adapter-notchpay.md): the calls, the
  production risks, and the "to confirm" items that decide whether the adapter
  is right, each marked with what the sandbox answered
- vpay's dated verification pages:
  [step 5](vpay:docs/status/verification/2026-10-21-notchpay-step5.md),
  [B3b](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md),
  [the step 1 probe run](vpay:docs/status/verification/2026-10-21-notchpay-sandbox-run.md),
  [the addressing fix](vpay:docs/status/verification/2026-10-21-notchpay-trx-reference.md),
  [the refunds probe](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md),
  [the two-step submit](vpay:docs/status/verification/2026-10-23-two-step-submit.md),
  [the immediate escalation](vpay:docs/status/verification/2026-10-23-needs-reconciliation.md),
  [the two-step split and channels in the sandbox](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md),
  [the per-network channel](vpay:docs/status/verification/2026-10-23-method-type-routing.md),
  [the `off` default and `invalid_payer`](vpay:docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md)
  and [the signature check](vpay:docs/status/verification/2026-10-23-webhook-signatures.md)
- [The Notch Pay sandbox runbook](vpay:docs/runbooks/notchpay-sandbox-test.md):
  how both parts are run
- [ADR-0031](vpay:docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md):
  the amended admission rule and its six conditions;
  [ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md):
  the two-step submit
- [RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md): vpay
  registering its own callback endpoints, and why Notch Pay's default is `off`;
  [RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md): checking a
  rail's callbacks
- [Providers](vpay:docs/status/providers.md): vpay's matrix of every rail it
  ships or has designed, cell by cell
- [`vpay-notchpay`](vpay:docs/reference/vpay-notchpay.md): the client crate's
  reference
- [The provider port](/rails/provider-port) and
  [MTN MoMo](/rails/mtn-momo) on this site
- Skill: [vpay-notchpay](skill:vpay-notchpay)
