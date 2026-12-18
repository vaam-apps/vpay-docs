---
title: Hosted and embedded checkout
description: vpay serves its own payer page, hosted by redirect or embedded in a frame.
status: partial
sources:
  - docs/flows/hosted-checkout.md
  - docs/runbooks/checkout.md
skills:
  - vpay-checkout
  - vpay-frontend
---

# Hosted and embedded checkout

vpay serves its own payer page so a merchant need not build one. The merchant's server creates a **Checkout Session** against a PaymentIntent it already has, and either redirects the payer to vpay's page (**hosted**) or frames that page inside its own site (**embedded**). The page collects what the rail needs, confirms, waits for the outcome from vpay's API, and sends the payer back. It has been walked end to end in a real browser, but every rail behind it was a WireMock stub, never a real rail. vpay's live-sandbox runbook, which recorded the 2026-09-15 MTN testing, drives the plain [browser checkout](/checkout/browser) example, not this page. Agents load [vpay-checkout](skill:vpay-checkout).

- [The rule the design rests on](/checkout/hosted-rule), [the two modes](/checkout/hosted-modes)
- [The checkout session](/checkout/hosted-session), [routes](/checkout/hosted-routes), [lifecycle](/checkout/hosted-lifecycle)
- [Configuring the page](/checkout/hosted-config)
- [The page](/checkout/hosted-page)
- [What can go wrong](/checkout/hosted-problems), [status](/checkout/hosted-status)
