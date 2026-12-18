---
title: Status of the MTN and Orange adapters
description: What each adapter call has proven.
status: partial
sources:
  - docs/status.md
skills:
  - vpay-docs-status
---

# Status of the MTN and Orange adapters

Part of [What works today](/guide/status).

| Adapter           | Status                  | Today                                                                                                                                                   |
| ----------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mtn_momo` charge | <Status s="partial" />  | Wire calls proven against WireMock. Since 2026-09-15 the charge path is also proven against MTN's real sandbox.                                         |
| `mtn_momo` refund | <Status s="unproven" /> | The Disbursements `transfer` call is written and WireMock-proven. It has never been called, and no real Disbursements credential exists in the project. |
| `orange_money`    | <Status s="unproven" /> | Wire calls proven against WireMock. Never called.                                                                                                       |

Detail: [status/backend.md](vpay:docs/status/backend.md), [status.md](vpay:docs/status.md). Next: [Notch Pay](/guide/status-notchpay).
