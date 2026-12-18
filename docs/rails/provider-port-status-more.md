---
title: Provider port status, the last parts
description: NeedsReconciliation, accepted_exposure, refunds and the 401 re-mint.
status: partial
sources:
  - docs/adr/0011-error-modelling.md

skills:
  - vpay-provider-adapters
---

# Provider port status, the last parts

Part of [Provider port parts still unproven](/rails/provider-port-status-unproven).

- **`NeedsReconciliation`.** <Status s="partial" /> No real Notch Pay charge has reached `unresolved` through it.
- **`accepted_exposure` and its boot warning.** <Status s="built" /> Declared by `notchpay` only, forwarded by `Measured`, logged at every boot.
- **`refund` through the port.** <Status s="unproven" /> MTN written and never called. Orange and Notch Pay are `NotImplemented`. The port has no refund status read.
- **401, re-mint, retry.** <Status s="unproven" /> No mapping exercises it on either rail.
