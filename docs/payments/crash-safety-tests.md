---
title: How crash safety is tested
description: Written crash states, order assertions and real SIGKILLs.
status: partial
sources:
  - docs/reference/vpay-worker.md
skills:
  - vpay-reconciler
---

# How crash safety is tested

Part of [Crash safety](/payments/crash-safety).

- **Written crash states.** `worker_recovery.rs` builds each kill point against a real Postgres, aged ninety seconds, and runs the real handler against a WireMock rail. The decisive assertion: every `provider_requests` row for the charge carries the **same** `provider_reference_id`. Unaged copies assert nothing moves. It also pins how a refused attempt is recorded: a refused status read is answered and a `503` is not; a resubmit refused as `Malformed` stays unanswered; a declined resubmit fails the charge, is recorded answered and is not sent again; a declined submit whose settlement was lost is failed by the worker.
- **The two-step order.** `worker_recovery.rs` drives each [two-step row](/payments/crash-safety-two-step-recovery), asserting the stub's request journal, so a case fails if a prompt was sent that should not have been. `confirm_rails.rs` asserts the confirm's row order.
- **The order on a decline.** `confirm_rails.rs` makes Postgres refuse the decline's settlement and asserts the attempt stays unanswered. It also makes the row refuse its completion after a settled decline and asserts the merchant still gets the decline.

More: [real `SIGKILL` tests](/payments/crash-safety-kill).
