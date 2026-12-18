---
title: What can go wrong in the lifecycle
description: A cancel racing a settlement, a refused decline, a silent rail.
status: partial
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# What can go wrong in the lifecycle

Part of [Payment lifecycle](/payments/lifecycle).

- **A cancel racing a settlement.** A confirm can commit its charge while a cancel's transaction is open. The settlement's status guard then matches nothing (`canceled` is not settleable) and rolls back loudly. There is one terminal state and one terminal event, but the rail took money for a withdrawn intent. vpay has **no repair path**; an operator reconciles it.
- **A decline whose settlement is refused.** If Postgres refuses the write that fails the charge, the confirm answers `503` and leaves the charge `submitting`, as a crash would. Once the age guard passes, the worker resubmits under the same reference, the rail declines again, and the worker fails the charge ([crash safety](/payments/crash-safety)).
- **The rail never answers.** After 24 hours the _charge_ becomes `unresolved` and a human is alerted. The intent stays where it is and polling continues hourly ([the reconciler](/payments/reconciler)).
- **The rail answers something only a person can settle.** Since v0.11.0 a Notch Pay read of `complete` for less than the charge, or a duplicate whose payer may have been prompted, makes the charge `unresolved` at once. The intent stays where it is.
