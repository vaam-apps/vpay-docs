---
title: Answers the adapter cannot read
description: Malformed is retried quietly. NeedsReconciliation escalates at once.
status: partial
sources:
  - docs/status/verification/2026-10-23-needs-reconciliation.md
  - docs/runbooks/unresolved-charges.md
skills:
  - vpay-reconciler
---

# Answers the adapter cannot read

Part of [the poll ladder](/payments/reconciler-ladder).

**An answer the adapter could not read is retried, not failed.** A garbled body or undocumented status is `Malformed`: the poll rides the ladder with a warning and no alert, because asking again may fix it. The charge reaches `unresolved` only at the 24-hour horizon. The attempt is recorded in `provider_requests` as answered (`status_code` `0`, `error_kind` `provider_error`), so an operator can tell it from a read the rail never answered ([runbook](vpay:docs/runbooks/unresolved-charges.md)).

Next: [answers only a person can settle](/payments/reconciler-needs-reconciliation).
