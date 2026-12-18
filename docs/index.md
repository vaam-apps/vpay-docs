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
Its maintainers are testing it on some clusters (the owner, 2026-10-21). At <Release /> the evidence is narrower: over seven payments settled against **MTN's real sandbox** (2026-09-15) and six test-mode payments through Notch Pay's **sandbox** (2026-10-21 and 22; two succeeded, three failed with the mapped code, one read as paid short was never counted). No cluster result, real payer, Orange API call, production call or settled refund is recorded. [What works today →](/guide/status)
:::

[What vpay does](/guide/highlights) · [Where to start](/guide/start-here)
