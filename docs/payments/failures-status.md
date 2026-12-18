---
title: Failure codes status in this release
description: What is mapped and tested, and what has met a real rail.
status: partial
sources:
  - docs/status/verification/2026-09-15.md
skills:
  - vpay-payments
---

# Failure codes status in this release

Part of [Failure codes](/payments/failures). Record: [the failure flow](vpay:docs/flows/failures.md#status).

- **The taxonomy.** <Status s="built" /> `vpay-core::failure`.
- **MTN mapping.** <Status s="partial" /> Row by row in both directions, checked against MTN's published enum, every mapped reason with a WireMock case.
- **Orange mapping.** <Status s="partial" /> Documented statuses mapped and tested; WireMock only.
- **Decline reaching the merchant.** <Status s="partial" /> `409 charge_declined`, `last_payment_error`, one `payment_intent.payment_failed`; rails are stubs.
- **Mappings faithful to real rails.** <Status s="unproven" /> Every decline at submit came from WireMock. MTN's sandbox (2026-09-15) produced no decline. Orange and Notch Pay's production were never called.

More: [Notch Pay mapping](/payments/failures-status-notchpay), [the sandbox sessions](/payments/failures-sessions).
