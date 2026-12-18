---
title: The Orange redirect payment
description: Token, webpayment, a payer redirect and a status query that settles.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-orange-money
---

# The Orange redirect payment

Part of [Orange Money](/rails/orange-money). Every call here is WireMock-only.

![The Orange redirect payment](/images/rails-orange-money-charge.svg){.diagram}

1. The merchant or checkout sends `POST /v1/payment_intents/{id}/confirm` for `orange_money` with a `return_url`.
2. The adapter mints a token: `POST /oauth/v2/token`, Basic auth, form grant.
3. It sends `POST /orange-money-webpay/{env}/v1/webpayment`. Orange answers `pay_token`, `payment_url`, `notif_token`.
4. vpay commits `pay_token` and `redirect_url` on the charge and answers `200`, intent `requires_action`, `next_action.redirect_to_url`.
5. The merchant redirects the payer to `payment_url`. The payer enters a one-time code obtained by USSD, and Orange sends them back to `return_url`.
6. Optionally Orange notifies `POST /provider/orange_money/callback` (a hint only, never received, body not confirmed). vpay answers `202` and pulls the poll forward.
7. The worker queries `POST .../v1/transactionstatus`: `INITIATED`, `PENDING`, `EXPIRED`, `SUCCESS` or `FAILED`, then settles.

More: [the return is not the outcome](/rails/orange-money-return).
