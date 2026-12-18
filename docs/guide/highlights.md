---
title: What vpay does
description: Four things vpay does, each with the page that explains it.
status: partial
sources:
  - README.md
skills:
  - vpay
---

# What vpay does

- **Payments that survive a crash.** One charge per intent, forever. vpay writes the rail's reference down before the payer can act. On Notch Pay, whose reference exists only in its own answer, that has taken two calls with a commit between them since v0.11.0. Only the rail's authenticated status query moves money. [Payment lifecycle](/payments/lifecycle).
- **Three rails, two journeys.** MTN MoMo and the Notch Pay aggregator prompt the payer's handset. Orange Money redirects to Orange's page. vpay branches on the adapter's capability, never the rail's name. [The provider port](/rails/provider-port).
- **Integrate the Stripe way.** Stripe's object model, idempotency and webhook signatures. Every call is a signed message under the merchant's own key, and the official stripe package works through a sealing httpClient. [Merchant API](/api/).
- **Briefings for agents.** Every page names the agent skills that cover the same ground, and the parity check fails when the two drift. [Agent skills](/skills/).

![vpay architecture: merchants, payers and staff reach one vpay-server binary through /v1, /v1/browser and /dash/v1. The worker polls the rails and delivers webhooks. Everything is stored in PostgreSQL. Rails sit behind the provider port.](/images/architecture.svg){.diagram}
