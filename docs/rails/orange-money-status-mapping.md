---
title: Orange status mapping
description: INITIATED and PENDING are Pending, SUCCESS succeeds, EXPIRED and FAILED fail.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md
skills:
  - vpay-orange-money
---

# Orange status mapping

Part of [Orange Money](/rails/orange-money).

- `INITIATED`, `PENDING`: `Pending`.
- `SUCCESS`: `Succeeded`.
- `EXPIRED`: `Failed(payer_timeout)`.
- `FAILED`: `Failed(provider_error)`. No sub-reasons are known.

`INITIATED` means the token exists and the payer has not started: where a charge sits if the merchant never redirects. It is `Pending`, not a failure.
