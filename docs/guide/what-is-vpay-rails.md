---
title: Two rails, two payer journeys
description: Push and redirect, chosen by a capability value, never a rail name.
status: partial
sources:
  - docs/flows/payment-lifecycle.md
  - docs/flows/adapter-notchpay.md
skills:
  - vpay
---

# Two rails, two payer journeys

Part of [What is vpay](/guide/what-is-vpay). Cards have one shape. Mobile money has at least two, and vpay's core picks between them by a **capability value** (`flow`).

![Push rail vs redirect rail: on MTN the payer enters a PIN on their handset and the intent goes to processing; on Orange the payer is redirected and the intent goes to requires_action](/images/rails.svg){.diagram}

- **MTN MoMo** (`push`): the payer enters a PIN on their handset. After `confirm` the intent is `processing`. vpay holds the payer's identifier, as an input to submit. **The payer can act before vpay saves.**
- **Orange Money** (`redirect`): the payer is redirected to Orange's hosted page. The intent is `requires_action`. The rail holds the identifier, and vpay may never learn it. **The payer cannot act before vpay saves.**

On a push rail the payer's phone buzzes as soon as vpay calls MTN, so vpay saves the reference **before** the call. On a redirect rail the payer can do nothing until vpay hands over a URL, so vpay saves Orange's token **before** it redirects. That is why [crash safety](/payments/crash-safety) has two enforcement points.

Next: [Notch Pay and routing](/guide/what-is-vpay-notchpay).
