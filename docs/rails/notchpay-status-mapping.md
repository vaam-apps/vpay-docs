---
title: Notch Pay status mapping
description: Which Notch Pay statuses become which vpay ChargeStatus.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
skills:
  - vpay-notchpay
---

# Status mapping {#status-mapping}

Part of [Notch Pay](/rails/notchpay).

- `pending`, `processing`, `incomplete`: `Pending`. `incomplete` (paid less than asked) is never a success.
- `complete`, `refunded`, `partialy-refunded`: `Succeeded`, **only if** `amount`, `amounts.total` and currency are the charge's. Else `NeedsReconciliation`.
- `canceled`: `Failed(payer_declined)`.
- `failed`, `rejected`: `Failed(provider_error)`.
- `expired`, `abandoned`: `Failed(payer_timeout)`.
- Any other status, or none: `Malformed`.
- `404` "Payment not found": `NotFound`, never on its own a failure ([crash safety](/payments/crash-safety)).

The read names no failure reason. On 2026-10-21 the sandbox's outcome numbers read `complete` (MTN and Orange success), `failed`, `expired` and `canceled`, with no reason. So the rail produces `payer_timeout`, `payer_declined`, `provider_error`, `provider_account_blocked`, `provider_unavailable` (the `409` for a payment nobody was prompted for) and `invalid_payer` (a process `422` on the phone alone). It never produces `insufficient_funds`. See [failures](/payments/failures).

More: [how the runs came out](/rails/notchpay-status-mapping-runs).
