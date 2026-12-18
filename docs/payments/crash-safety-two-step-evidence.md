---
title: Two-step evidence
description: Proven against WireMock, never by vpay against Notch Pay, and what the probe measured.
status: partial
sources:
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-reconciler
---

# Two-step evidence

Part of [Two-step push rails](/payments/crash-safety-two-step). All of it is proven against WireMock and a real Postgres, **never by vpay against Notch Pay**: six two-step cases in `worker_recovery.rs` (one per row, one for a charge never sent, and the fourth row reached by its resubmit as well as its poll) and two in `confirm_rails.rs`, which assert the row order and that a failed prompt leaves the charge holding its `trx.…`. The sandbox payments of 2026-10-21 and 22 ran the one-call build.

Next: [what the probe measured](/payments/crash-safety-two-step-probe).
