---
title: The sandbox sessions behind the failure codes
description: The runs of 2026-09-15, 2026-10-21 and 2026-10-22.
status: partial
sources:
  - docs/status/verification/2026-10-21-notchpay-step5.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
skills:
  - vpay-payments
---

# The sandbox sessions behind the failure codes

Part of [Failure codes status](/payments/failures-status).

- **MTN, 2026-09-15.** The first documented session took three runs: the first two stopped at the token mint on adapter bugs, the third settled its charge. Over seven payments succeeded across the testing and no charge decline was observed, so no row of the mapping tables was tested ([log](vpay:docs/status/verification/2026-09-15.md)).
- **Notch Pay, 2026-10-21.** Three payments: one succeeded, one read `failed` and became `provider_error`, one read `complete` for less than its amount and was refused ([log](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)).
- **Notch Pay, 2026-10-22.** The other three outcome numbers: timeout failed `payer_timeout`, canceled failed `payer_declined`, and the Orange number succeeded ([log](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)).

These are the only declines with a mapped reason a real rail has produced through vpay. They are sandbox test numbers, not payers.
