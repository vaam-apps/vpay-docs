---
title: Notch Pay sandbox, 22 October
description: Three more outcome numbers, and four refused refunds.
status: partial
sources:
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
skills:
  - vpay-docs-status
---

# Notch Pay sandbox, 22 October

Part of [Sandbox evidence](/guide/status-evidence). The same stack took Notch Pay's other three outcome numbers through ([the run](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)):

- 240 XAF, the MTN timeout number, failed `payer_timeout`.
- 250 XAF, the MTN canceled number, failed `payer_declined`.
- 260 XAF, Notch Pay's **Orange** success number, reached `succeeded` with a 260 XAF capture. That is an Orange payer through Notch Pay's push. Orange's own API, behind the `orange_money` adapter, is untouched.

The same day vpay's probe asked Notch Pay's `POST /refunds` four times. Each answer was `403` with nothing refunded ([the probe](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md)).

All six payments ran the one-call build. Since v0.11.0 vpay splits Notch Pay's push into two calls with a commit between, and has not run that split against Notch Pay.
