---
title: What is vpay
description: A Stripe-shaped payment gateway for Cameroon mobile money, in live testing.
status: partial
sources:
  - README.md
  - docs/status.md
skills:
  - vpay
---

# What is vpay

vpay is meant to be a small, provider-agnostic payment gateway for Cameroon and Central Africa. Merchants integrate it as they would Stripe: the same object model, idempotency semantics and webhook signature scheme. Underneath it talks to mobile-money rails that behave nothing like cards. MTN MoMo and Orange Money were the first two adapters. v0.9.0 added [Notch Pay](/rails/notchpay), an aggregator collecting both networks through one account. None defines the architecture.

::: warning vpay is in live testing
Its maintainers are testing it for live use on some clusters (the owner's statement, 2026-10-21); it is not generally available. No result is recorded at <Release />. Apart from over seven successful MTN **sandbox** payments (2026-09-15) and six test-mode Notch Pay **sandbox** payments (2026-10-21 and 22), recorded payment evidence is WireMock stubs. See [What works today](/guide/status).
:::

![System overview: a merchant, the vpay-server serve and worker modes, Postgres, the two rails, the checkout page, the dashboard and outbound webhooks](/images/architecture.svg){.diagram}

[Who it is for](/guide/what-is-vpay-readers), [two rails](/guide/what-is-vpay-rails), [the API](/guide/what-is-vpay-api), [the system](/guide/what-is-vpay-system), [the repository](/guide/what-is-vpay-repository), [status](/guide/what-is-vpay-status).
