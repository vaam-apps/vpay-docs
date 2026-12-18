---
title: Leaf classifications worth knowing
description: UniqueViolation, WriteMatchedNoRow, Transport, Malformed, NeedsReconciliation and Rejected.
status: built
sources:
  - docs/adr/0011-error-modelling.md
skills:
  - vpay-conventions
---

# Leaf classifications worth knowing

Part of [How an error is classified](/payments/errors-classified).

- `DbError::UniqueViolation` is `Conflict` and `resource_conflict` ("you already did this"), not `invalid_state`.
- `DbError::WriteMatchedNoRow` is `Internal`: only vpay's own code can cause it.
- `ProviderError::Transport` and `Malformed` are `Rail`, retried by the poll ladder.
- `ProviderError::NeedsReconciliation`, added by ADR-0011's 2026-10-23 amendment, is `Rail` with severity `error`. The API answers it as it answers a `Malformed` (`502`, outcome unknown), and the worker escalates the charge to `unresolved` on the first one instead of retrying ([reconciler](/payments/reconciler)). It is the one place a composite acts on a leaf's variant, ADR-0011's documented exception.
- `ProviderError::Rejected` is `Conflict` with retry `NewAttempt`, which the worker reads as `Terminal`: the job ends and is not re-run. A resubmit the rail declines has already failed the charge by the time its error is raised ([crash safety](/payments/crash-safety-recovery)).

There is deliberately **no** `ProviderError::retryable()`. Retry policy is `Classify::retry`; a second oracle beside it is what ADR-0011 exists to prevent.
