---
title: What the Notch Pay sandbox runs covered
description: Six test-mode payments through vpay itself, on documented outcome numbers.
status: partial
sources:
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
skills:
  - vpay-notchpay
---

# What the Notch Pay sandbox runs covered

Part of [Notch Pay](/rails/notchpay). On 2026-10-21 Notch Pay's real sandbox answered RFC-0012's sandbox questions through `vpay-notchpay`'s probe, **not the adapter** ([verification](vpay:docs/status/verification/2026-10-21-notchpay-sandbox-run.md)). It contradicted the adapter's addressing: process and read take Notch Pay's `trx.…` reference, and vpay's own reference is a `404`. The adapter was fixed the same day, in v0.9.1.

**Six test-mode payments have since gone through vpay itself** (server, worker and Postgres, `livemode=false`, test keys, the maintainer's machine), on Notch Pay's documented sandbox outcome numbers:

- **Step 5, 2026-10-21** ([verification](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)): an MTN success, an MTN "other failure", and an "insufficient funds" number that read `complete` for less than its amount and was refused, never a success.
- **Runbook B3b, 2026-10-22** ([verification](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)): an MTN timeout (`payer_timeout`), an MTN cancel by the payer (`payer_declined`), and an **Orange** success.

More: [the stacks](/rails/notchpay-sandbox-stubs).
