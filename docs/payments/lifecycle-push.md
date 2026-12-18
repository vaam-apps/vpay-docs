---
title: Create, confirm, settle on a push rail
description: The MTN MoMo sequence from create to webhook.
status: partial
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# Create, confirm, settle on a push rail

Part of [Payment lifecycle](/payments/lifecycle).

![A push-rail payment from create to webhook](/images/payments-lifecycle-push.svg){.diagram}

1. The merchant sends `POST /v1/payment_intents`. vpay inserts the intent in `requires_payment_method` and answers `200`.
2. The merchant sends `POST /v1/payment_intents/{id}/confirm` with the `msisdn`.
3. vpay commits the charge in `submitting` and its `poll_charge` job.
4. vpay sends `POST /collection/v1_0/requesttopay`. MTN answers `202` with an empty body, and the payer's handset prompts for a PIN.
5. vpay marks the charge submitted and the intent `processing`, and answers `200` with `next_action: null`.
6. The worker polls `GET /collection/v1_0/requesttopay/{ref}` on the ladder until a terminal answer.
7. In one transaction the charge and intent become `succeeded` and the event is written.
8. vpay sends the `payment_intent.succeeded` webhook.

The `next_action` a merchant receives is rendered **only** from the committed charge row, never from the adapter's in-memory answer. Redirect version: [redirect rail](/payments/lifecycle-redirect).
