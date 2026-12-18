---
title: What the probe measured at Notch Pay
description: Notch Pay's side of the two-step split, measured on 2026-10-23.
status: partial
sources:
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md

skills:
  - vpay-reconciler
---

# What the probe measured at Notch Pay

Part of [Two-step evidence](/payments/crash-safety-two-step-evidence).

Notch Pay's side was measured on 2026-10-23 through vpay's probe, not vpay ([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)):

- A payment initialized and never processed read `pending` for at least an hour. That is what vpay leaves when it stops between `prepare` and `submit`, open to whoever holds the public key for at least that long. Its expiry was not seen.
- A process 300 s after the initialize was accepted and completed, as the worker's resubmit expects.
- A process 3600 s late was accepted (`202`), but whether it would complete is not shown: the payment stalled in `processing`, as others did while an endpoint created through Notch Pay's webhooks API existed. With it deleted, two payments on 2026-10-24 were final within about 5 s. Consistent with it being the cause, and still a correlation.
- The same reference sent again answered `409`, as the first row expects.
