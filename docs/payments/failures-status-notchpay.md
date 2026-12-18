---
title: Notch Pay failure mapping status
description: What the sandbox witnessed and what met WireMock only.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
skills:
  - vpay-payments
---

# Notch Pay failure mapping status

Part of [Failure codes status](/payments/failures-status).

- **Mapping.** <Status s="partial" /> The eleven documented statuses are mapped and unit-tested. Five are driven against WireMock, plus `provider_unavailable` from `prepare`'s `409` and `invalid_payer` from a process `422` on `phone` alone.
- **Witnessed in the real sandbox**, through the adapter: `failed`, `expired` and `canceled` becoming `provider_error`, `payer_timeout` and `payer_declined`.
- **WireMock only:** `provider_unavailable` and `invalid_payer`. The wrong-network `422` was measured on 2026-10-23 through vpay's probe, not vpay, which has never sent `cm.mtn` or `cm.orange` to Notch Pay.
- Notch Pay's sandbox declined two payments with a mapped reason on 2026-10-22 (`payer_timeout`, `payer_declined`, from documented test numbers) and failed one into `provider_error` on 2026-10-21.

The column is "stub only" because each row's proof is a WireMock case. Notch Pay's production has never been called.
