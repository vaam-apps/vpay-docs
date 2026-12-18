---
title: Core concepts
description: The ideas a newcomer needs before reading anything else about vpay, each on its own page.
status: partial
sources:
  - docs/flows/README.md
  - docs/README.md
skills:
  - vpay-payments
---

# Core concepts

Mobile money differs from cards. The payer approves the payment somewhere vpay cannot see, callbacks cannot be trusted, and a payment still pending after fifteen minutes can succeed hours later. These pages explain the ideas that follow from that.

- [PaymentIntent and Charge](/guide/concepts-payment-intent): the objects, and one charge per intent.
- [Money and rails](/guide/concepts-rails): integer minor units and the provider port.
- [Capabilities](/guide/concepts-capabilities)
- [Payment-method types](/guide/concepts-method-types): the payer picks a network, vpay picks the rail.
- [Callbacks are hints](/guide/concepts-callbacks)
- [Crash safety](/guide/concepts-crash-safety)
- [Idempotency keys and webhooks](/guide/concepts-webhooks)
- [The reconciler](/guide/concepts-reconciler)

::: info Designed is not the same as built
vpay's flow documents describe the _design_. Where a concept is only proven against WireMock stubs, its page says so. See [What works today](/guide/status).
:::

Index of vpay's flow documents: [`docs/flows/README.md`](vpay:docs/flows/README.md). Load [vpay-payments](skill:vpay-payments) for the money path and [vpay-reconciler](skill:vpay-reconciler) for the worker.
