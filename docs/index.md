---
layout: home
title: vpay
titleTemplate: Human documentation
description: Human documentation for vpay, a payment orchestrator for Cameroon mobile money rails.
sources:
  - README.md
  - docs/status.md

# The Datasheet panel (docs/about/charter/layouts). Every word is data here.
datasheet:
  label: VPAY / PAYMENT GATEWAY
  state: LIVE TESTING
  sheet: SPEC SHEET 01
  name: vpay
  lead: A Stripe-shaped payment gateway for Cameroon mobile money. Every request is a signed message; no API key.
  actions:
    - text: Run it locally
      link: /guide/quickstart
    - text: What works today
      link: /guide/status
  command: just demo
  stats:
    - value: "3"
      label: RAILS
    - value: Ed25519
      label: SIGNED
    - value: "2"
      label: MERCHANT SDKS
    - value: Apache-2.0
      label: LICENCE
  roads:
    - kicker: 01 · START
      title: Run it locally
      text: Server, worker and a stub rail on your machine.
      link: /guide/quickstart
    - kicker: 02 · INTEGRATE
      title: Take a payment
      text: Signed requests, the SDKs, hosted checkout.
      link: /payments/accept-mobile-money
    - kicker: 03 · OPERATE
      title: Run it in production
      text: Configuration, deployment, runbooks.
      link: /operate/configuration
    - kicker: 04 · AGENTS
      title: Agent skills
      text: What your coding agent should load first.
      link: /skills/
  figure:
    label: FIG. 01
    title: HOW A PAYMENT SETTLES
    steps:
      - who: MERCHANT
        text: Create intent
      - who: MERCHANT
        text: Confirm on a rail
      - who: VPAY
        text: Commit the charge
        hot: true
      - who: RAIL
        text: Payer approves
      - who: WORKER
        text: Read status, settle
        hot: true
      - who: MERCHANT
        text: Signed webhook
    note: A CALLBACK CARRIES IDS, NEVER A STATUS. ONLY THE RAIL'S STATUS QUERY MOVES MONEY.
  status:
    title: In live testing, not GA.
    text: What the evidence shows, rail by rail.
    link:
      text: Every feature's status
      link: /guide/status
    rows:
      - rail: MTN MoMo
        sandbox: Settled, over 7 payments
        proven: true
        production: Not yet
      - rail: Notch Pay
        sandbox: 2 of 6 test payments settled
        proven: true
        production: Not yet
      - rail: Orange Money
        sandbox: Never called
        production: Not yet
      - rail: Refunds
        sandbox: None settled
        production: Not yet
---

::: warning vpay is in live testing, not generally available
vpay is no longer a scaffold. Its maintainers are testing it for live use on
some clusters (the owner's statement, 2026-10-21), ahead of general
availability. What the evidence at <Release /> shows is narrower: over seven
payments settled against **MTN's real sandbox** on 2026-09-15, using a test
number the sandbox settles by itself, and six test-mode payments went through
vpay's Notch Pay adapter to **Notch Pay's real sandbox** on 2026-10-21 and -22
(two succeeded, three failed with the code vpay maps them to, and one Notch Pay
read as paid for less than its amount was never counted as a success). No result from
the cluster tests is recorded yet, and everything this site marks unproven is
still unproven: vpay's own record still shows no real payer prompted, no call
to Orange's own API, no call to a production rail, and no refund settled. Check
each feature's status before you rely on it.
[What works today →](/guide/status)
:::

## What vpay does

- **Payments that survive a crash.** One charge per intent, forever. vpay writes
  the rail's reference down before the payer can act. On Notch Pay, whose
  reference exists only in its own answer, that has taken two calls with a commit
  between them since v0.11.0. Only the rail's authenticated status query moves
  money. [Payment lifecycle](/payments/lifecycle).
- **Three rails, two journeys.** MTN MoMo and the Notch Pay aggregator prompt the
  payer's handset. Orange Money redirects them to Orange's page. vpay branches on
  the adapter's capability, never on the rail's name.
  [The provider port](/rails/provider-port).
- **Integrate the Stripe way.** Stripe's object model, idempotency and webhook
  signatures. Every call is a signed message under the merchant's own key, and
  the official stripe package works through a sealing httpClient.
  [Merchant API](/api/).
- **Briefings for agents.** Every page names the agent skills that cover the same
  ground, and the parity check fails when the two drift apart.
  [Agent skills](/skills/).

## The shape of it

![vpay architecture: merchants, payers and staff reach one vpay-server binary through /v1, /v1/browser and /dash/v1. The worker polls the rails and delivers webhooks. Everything is stored in PostgreSQL. Rails sit behind the provider port.](/images/architecture.svg){.diagram}

## Where to start

| If you want to…                     | Read                                                                                                      |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------- |
| decide whether vpay fits            | [What is vpay?](/guide/what-is-vpay), then [What works today](/guide/status)                              |
| run it on your machine              | [Run it locally](/guide/quickstart)                                                                       |
| integrate a merchant backend        | [Merchant API](/api/), [Signed requests](/api/signed-requests), [SDKs](/sdks/)                            |
| give a merchant's AI agent access   | [MCP for agents](/api/mcp), a first slice                                                                 |
| take a payment from a payer         | [Hosted checkout](/checkout/hosted), [Browser checkout](/checkout/browser)                                |
| understand where money can go wrong | [Payment lifecycle](/payments/lifecycle), [Crash safety](/payments/crash-safety)                          |
| operate it                          | [Configuration](/operate/configuration), [Deployment](/operate/deployment), [Runbooks](/operate/runbooks) |
| point a coding agent at it          | [Agent skills](/skills/)                                                                                  |
