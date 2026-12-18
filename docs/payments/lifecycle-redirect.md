---
title: Create, confirm, settle on a redirect rail
description: The Orange Money sequence from create to webhook.
status: unproven
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# Create, confirm, settle on a redirect rail

Part of [Payment lifecycle](/payments/lifecycle).

![A redirect-rail payment from create to webhook](/images/payments-lifecycle-redirect.svg){.diagram}

1. The merchant creates the intent and gets `requires_payment_method`.
2. The merchant sends `POST /v1/payment_intents/{id}/confirm` with a `return_url`.
3. vpay commits the charge in `submitting`, the `return_url` and the `poll_charge` job.
4. vpay sends `POST /webpayment`. Orange answers with a `pay_token` and a `payment_url`.
5. vpay commits the `pay_token` and `redirect_url` on the charge, and answers `200` with `requires_action` and `next_action.redirect_to_url`.
6. The merchant redirects the payer to the rail's page, and the payer enters the OTP from USSD.
7. The worker polls `POST /transactionstatus` with `order_id`, amount and `pay_token`.
8. In one transaction the charge, intent and event settle, and vpay sends `payment_intent.succeeded`.

As on a push rail, `next_action` is rendered only from the committed charge row. This sequence has never met Orange.
