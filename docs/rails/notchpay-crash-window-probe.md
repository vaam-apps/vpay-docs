---
title: What the probe measured about the two-step split
description: Initialize, then process 300 s or 3600 s later.
status: unproven
sources:
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md

skills:
  - vpay-notchpay
---

# What the probe measured about the two-step split

Part of [The Notch Pay crash window](/rails/notchpay-crash-window).

The probe measured Notch Pay's side on 2026-10-23: a payment initialized and never processed read `pending` after an hour. A process 300 s after initialize was accepted and read `complete` about 5 s later. The same reference sent again answered `409` "Reference already existing", as the adapter expects. A process 3600 s late was accepted, but the payment stalled in `processing`.
