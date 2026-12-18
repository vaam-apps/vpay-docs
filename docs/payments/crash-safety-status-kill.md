---
title: "Crash safety status: kills and real rails"
description: Kill tests, Orange and real rails.
status: partial
sources:
  - docs/flows/crash-safety.md

skills:
  - vpay-reconciler
---

# Crash safety status: kills and real rails

Part of [Crash safety status in this release](/payments/crash-safety-status).

- **Kill point 2 and mid-poll crash under real `SIGKILL`.** <Status s="partial" /> `worker_kill9.rs`, MTN only, the rail a WireMock container.
- **Kill point 1 under a real signal.** <Status s="not-built" /> Written, not caused: no network call exists at that instant for a signal to land in.
- **Any kill case on Orange Money.** <Status s="not-built" />
- **Recovery against a real rail.** <Status s="unproven" /> No sandbox payment (MTN 2026-09-15, Notch Pay 2026-10-21 and 22) exercised a recovery case.

What is proven is that vpay executes its recovery table correctly, not that rails behave as its documents claim. Record: [the crash-safety flow](vpay:docs/flows/crash-safety.md). Also [unresolved charges](vpay:docs/runbooks/unresolved-charges.md) and [Reconciler](/payments/reconciler).
