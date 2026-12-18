---
title: Notch Pay
description: An aggregator collecting MTN and Orange through one account, a push rail, sandbox-tested only.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
  - docs/status/providers.md
  - docs/reference/vpay-notchpay.md
skills:
  - vpay-notchpay
  - vpay-provider-adapters
---

# Notch Pay

Notch Pay is an **aggregator**: one account collects MTN MoMo and Orange Money in Cameroon, through `cm.mtn` or `cm.orange` when the payer chose a network, else `cm.mobile`. Agents load [vpay-notchpay](skill:vpay-notchpay). It is the `notchpay` rail, added in v0.9.0. It is a **push** rail like MTN: the payer is prompted on their handset, the payment is addressed by **Notch Pay's own reference** (`trx.…`), and only the authenticated status read moves money.

The adapter is `backends/crates/vpay-adapter-notchpay`, on the client crate `vpay-notchpay`, from Notch Pay's `openapi.yaml` 2.1.0, corrected on 2026-10-21 from the sandbox.

::: danger The sandbox has been called through the adapter. Production never has.
No payer was prompted and no money moved. See [the sandbox runs](/rails/notchpay-sandbox) and [what is unproven](/rails/notchpay-not-proven).
:::

- [ADR-0031](/rails/notchpay-adr-0031), [the production risk](/rails/notchpay-risk)
- [The push payment](/rails/notchpay-payment), [channel](/rails/notchpay-channel), [read](/rails/notchpay-read)
- [Status mapping](/rails/notchpay-status-mapping), [configuration](/rails/notchpay-callbacks-config), [callbacks](/rails/notchpay-callbacks), [refunds](/rails/notchpay-refunds), [status](/rails/notchpay-status)
