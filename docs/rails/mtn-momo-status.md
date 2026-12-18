---
title: MTN MoMo status in this release
description: What has met MTN's sandbox and what has not.
status: partial
sources:
  - docs/status/verification/2026-09-15.md
skills:
  - vpay-mtn-momo
---

# MTN MoMo status in this release

Part of [MTN MoMo](/rails/mtn-momo). Record: [MTN adapter flow § Status](vpay:docs/flows/adapter-mtn-momo.md#status) and the [2026-09-15 verification page](vpay:docs/status/verification/2026-09-15.md).

- **Collections token mint.** <Status s="partial" /> Called against MTN's real sandbox on 2026-09-15.
- **`submit` and `query_status`.** <Status s="partial" /> Over seven sandbox payments succeeded; WireMock conformance otherwise.
- **`parse_callback` and the route.** <Status s="unproven" /> Only vpay's own tests have called it. MTN's method is open.
- **Failure mapping.** <Status s="unproven" /> Every row against WireMock; no MTN decline observed.
- **`refund` (Disbursements `transfer`).** <Status s="unproven" /> Written and WireMock-proven, never called, no real credential, refunds stay `pending`.

More: [the last parts](/rails/mtn-momo-status-more).
