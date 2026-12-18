---
title: A short collection is never a success
description: The insufficient-funds number reads complete for less than was asked.
status: partial
sources:
  - docs/status/verification/2026-10-23-needs-reconciliation.md
skills:
  - vpay-notchpay
---

# A short collection is never a success

Part of [Status mapping](/rails/notchpay-status-mapping). **The "insufficient funds" number reads `complete`, for less than was asked** (`amount` 107, `amounts.total` 105, in step 1). Comparing `amount` alone would have made it a success. A success needs `amounts.total` to be the charge's too, and a read with no `amounts` is refused as well.

In step 5 the charge was refused on every read after the first and never succeeded. Under that day's code it would have reached `unresolved` only after 24 hours. **Since 2026-10-23** ([#313](https://github.com/vaam-apps/vpay/issues/313)) such an answer is `NeedsReconciliation`: the worker makes the charge `unresolved` on the first read that says so, and an operator is alerted. That is proven against WireMock and a real Postgres ([verification](vpay:docs/status/verification/2026-10-23-needs-reconciliation.md)), not against Notch Pay.
