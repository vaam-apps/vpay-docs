---
title: Crash safety status in this release
description: What is built, what is proven only against stubs, and what is not built.
status: partial
sources:
  - docs/flows/crash-safety.md
skills:
  - vpay-reconciler
---

# Crash safety status in this release

Part of [Crash safety](/payments/crash-safety).

- **Write-before-network ordering in confirm.** <Status s="built" /> `redirect_confirm_commits_the_rails_material_before_it_answers`, `an_unreachable_rail_leaves_the_charge_where_recovery_expects_it`.
- **Recovery table read by the worker.** <Status s="built" /> `worker_recovery.rs`, 36 cases against real Postgres, none ignored.
- **Two-step submit on Notch Pay (ADR-0032).** <Status s="partial" /> Six cases in `worker_recovery.rs` and two in `confirm_rails.rs`, against WireMock and a real Postgres. vpay has never run the split against Notch Pay's sandbox. The ADR is Accepted.
- **A declined submit fails the charge before its row.** <Status s="partial" /> Same order in confirm and the worker's resubmit; proven on a real Postgres, with the decline from WireMock.

More: [kills and real rails](/payments/crash-safety-status-kill).
