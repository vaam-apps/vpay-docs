---
title: "Webhooks"
description: How vpay tells a merchant that something happened with a signed event, and where each rule is written.
status: partial
sources:
  - docs/flows/webhooks.md
  - docs/flows/webhooks/events-api-and-recovery.md
skills:
  - vpay-webhooks
  - vpay-merchant-api
---

# Webhooks

vpay tells a merchant that something happened (a payment settled, a customer was erased, an invoice was paid) by POSTing a signed `event` to an endpoint the merchant configured. The signature scheme is Stripe's, copied exactly, so existing verification code works unchanged.

::: warning Never to a merchant outside this repository
Every receiver in vpay's history is a WireMock host or the demo shop, both on a compose network. **No webhook has ever reached a merchant endpoint outside this repository**, and no deployment has ever refused one either.
:::

Agents working on delivery should load [vpay-webhooks](skill:vpay-webhooks).

Start with [the event types](/api/webhooks-events), then [the outbox](/api/webhooks-outbox) and [signing](/api/webhooks-signing).
