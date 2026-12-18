---
title: How recovery reads the rows
description: The age guard, NotFound, and what NULL means on a row.
status: built
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-reconciler
---

# How recovery reads the rows

Part of [Recovering a `submitting` charge](/payments/crash-safety-recovery).

- **The age guard comes first.** A `submitting` charge is also the ordinary state of a confirm inside its rail call, and below the window nothing on disk tells them apart. Postgres measures the age at both ends, so a fast worker clock cannot shrink the window.
- **A bare `NotFound` never fails a charge.** Resubmitting is always safe, so every ambiguity resolves toward "find out". The threshold needs both conditions because three polls can happen in under a second, and a rail slow to index a charge looks like one that never got it.
- **The table applies only while the charge is `submitting`.** After the rail answers, a `NotFound` is an ordinary pending answer.
- **`NULL` on a `submit` row means the outcome is unknown.** A resubmit ending in any error but a decline is written `NULL` with its `error_kind`: a transport failure, a misconfiguration, a `Malformed` answer (MTN's unfollowed `307`), or `NeedsReconciliation` (Notch Pay's unresolvable `409`, since v0.11.0). The next poll then polls rather than advancing a charge whose fate nobody knows. `NeedsReconciliation` also escalates the charge to `unresolved` at once ([reconciler](/payments/reconciler-timers#timers-assert-nothing)).

More: [declines and status reads](/payments/crash-safety-rows-more).
