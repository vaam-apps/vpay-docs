---
title: Notch Pay sandbox, 21 October
description: Three test-mode payments through the notchpay adapter.
status: partial
sources:
  - docs/status/verification/2026-10-21-notchpay-step5.md
skills:
  - vpay-docs-status
---

# Notch Pay sandbox, 21 October

Part of [Sandbox evidence](/guide/status-evidence). On 2026-10-21 vpay itself (server, worker and Postgres, `livemode=false`, test keys) took three test-mode payments through its [Notch Pay](/rails/notchpay) adapter to **Notch Pay's real sandbox**, at its documented outcome numbers ([the run](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)):

- 210 XAF reached `succeeded` on the worker's status read, with a 210 XAF capture posted to the ledger.
- 220 XAF reached `failed`, and the intent went back to `requires_payment_method`.
- 230 XAF was read `complete` by Notch Pay for less than its amount. vpay refused every read after the first as `Malformed`, so the charge was never a success and was still `pending` 15 minutes later. Escalation to `unresolved` was not observed.

Since v0.11.0 that answer escalates the charge to `unresolved` on the first such read. That is proven against WireMock and a real Postgres, not run against Notch Pay.
