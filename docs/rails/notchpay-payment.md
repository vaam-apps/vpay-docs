---
title: "The Notch Pay push payment"
description: Two port calls with a commit between them, prepare then submit.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
  - docs/status/verification/2026-10-23-two-step-submit.md
skills:
  - vpay-notchpay
---

# The push payment

Part of [Notch Pay](/rails/notchpay). A charge is **two port calls with a commit between them** ([ADR-0032](vpay:docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md), since 2026-10-23). The adapter declares `SubmitSteps::PrepareThenSubmit`, the only rail that does. The wire calls have met Notch Pay's sandbox through vpay (six payments, 2026-10-21 and 22) and WireMock. The two port calls and per-network channels have met WireMock only. Production never.

![The Notch Pay charge](/images/rails-notchpay-payment.svg){.diagram}

1. `prepare` sends `POST /payments` (amount, XAF, phone, reference = the charge UUID). Notch Pay answers `201 pending`, `trx.…`, `trxref` = the charge UUID. Nobody is prompted.
2. The core commits `trx.…` on the charge, then writes the `submit` row.
3. `submit` sends `POST /payments/{trx.…}` (channel `cm.mtn`, `cm.orange` or `cm.mobile`, and the phone). Notch Pay sends the USSD prompt and answers `202`. `Submitted`, no redirect.
4. Optionally a webhook arrives. vpay answers `202` and pulls the poll forward unless the verdict is `Invalid`. It is a hint only, and none has reached vpay.
5. The worker reads `GET /payments/{trx.…}`: `pending`, `complete`, `failed`, `expired`, `canceled`, and others.

More: [headers](/rails/notchpay-payment-headers).
