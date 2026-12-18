---
title: Charges left by the one-call build
description: A charge with an unanswered submit row and no trx may have prompted the payer.
status: unproven
sources:
  - docs/status/verification/2026-10-23-two-step-submit.md

skills:
  - vpay-notchpay
---

# Charges left by the one-call build

Part of [The Notch Pay crash window](/rails/notchpay-crash-window).

A charge left by the earlier one-call build, with an unanswered `submit` row and no `trx.…`, may have prompted the payer and still needs an operator. A lost initialize leaves a payment nobody processed, which Notch Pay is expected to expire after three hours, by its own wording. Proven against WireMock and a real Postgres, each guard mutation-checked ([verification](vpay:docs/status/verification/2026-10-23-two-step-submit.md)). vpay has **not** run the split against Notch Pay.
