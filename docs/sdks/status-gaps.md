---
title: "SDKs: two gaps in vpay"
description: "Two gaps the SDKs share with vpay: balance and refund settlement."
status: partial
sources:
  - docs/status/merchant-sdks.md
skills:
  - vpay-sdks
---

# One method with no route, one refund that never settles

Part of [Status in this release](/sdks/status).

Both SDKs ship `balance.retrieve`, and the server does not serve `/v1/balance`. Since <Release /> both refuse it locally, before anything is signed, because no operation in the contract table serves it.

A `refunds.create` from either SDK reaches a real handler and returns a `pending` refund that **nothing settles**: there is no refund poll ladder. That is a gap in vpay, not a parity gap.
