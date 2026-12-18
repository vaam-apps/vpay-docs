---
title: Notch Pay outcome numbers run through vpay
description: Every sandbox outcome number and what it became.
status: partial
sources:
  - docs/status/verification/2026-10-22-notchpay-b3b.md
skills:
  - vpay-notchpay
---

# Notch Pay outcome numbers run through vpay

Part of [Status mapping](/rails/notchpay-status-mapping). Every one of the numbers has now run through vpay.

- The MTN and Orange success numbers became `succeeded`, each with one balanced ledger capture and `payment_intent.succeeded`.
- The "other failure" number became `provider_error`, the timeout number `payer_timeout` and the cancel number `payer_declined`, each with the intent back at `requires_payment_method`.
- Each settled on the worker's second read, 11 to 15 seconds after create, with no webhook.

The failure numbers that ran through vpay were MTN's. Notch Pay's testing page gives the same five outcome numbers for Orange, and the probe ran Orange's on `cm.orange` on 2026-10-23, where they read as MTN's do. vpay itself has not run Orange's failure path.
