---
title: The MTN callback
description: MTN signs nothing, sends once, and its HTTP method is unsettled.
status: unproven
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-mtn-momo
---

# The MTN callback

Part of [MTN MoMo](/rails/mtn-momo). Settlement never depends on the callback. MTN signs nothing and sends no shared secret, so `parse_callback` returns the reference (from `referenceId`, else `externalId`) and ignores the body's `status`. The callback check added in v0.12.0 has nothing to check: the adapter answers `NotChecked`. The worker's authenticated status query on the [poll ladder](/payments/reconciler) moves money.

MTN's documentation says it sends a callback **once**, with no retry, and recommends polling. A callback vpay misses is not resent. That costs latency, not money: the ladder reads the charge at its next rung.

More: [the open HTTP method](/rails/mtn-momo-callback-method).
