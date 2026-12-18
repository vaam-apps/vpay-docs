---
title: Real SIGKILL tests
description: worker_kill9.rs kills the shipping binary with signal 9.
status: partial
sources:
  - docs/reference/vpay-worker.md

skills:
  - vpay-reconciler
---

# Real SIGKILL tests

Part of [How crash safety is tested](/payments/crash-safety-tests).

- **Real `SIGKILL`s.** `worker_kill9.rs` runs the shipping binary against real Postgres and WireMock and kills it with signal 9: a worker mid-poll (the charge settles exactly once after its lease is reaped) and a server mid-submit (kill point 2: the worker polls and **never** resubmits).
- **Graceful stops** are on [the reconciler page](/payments/reconciler-drain#sigterm-and-the-drain).
