---
title: Has it met a real rail?
description: Each rail call and what, if anything, it has met.
status: partial
sources:
  - docs/status/providers.md
skills:
  - vpay-docs-status
---

# Has it met a real rail?

Part of [Sandbox evidence](/guide/status-evidence).

| Call                                           | Met a real rail?                                                                 |
| ---------------------------------------------- | -------------------------------------------------------------------------------- |
| MTN MoMo charge (submit and status query)      | Over seven successful sandbox payments, 2026-09-15. Test MSISDN, no money moved. |
| MTN MoMo refund (Disbursements transfer)       | No. Written, WireMock-proven, product never called.                              |
| Orange Money, every call                       | No. WireMock only.                                                               |
| Notch Pay charge (submit and status query)     | Sandbox only: six test-mode payments, 2026-10-21 and 22. Never production.       |
| Notch Pay refund                               | No. A `NotImplemented` token; the sandbox answered `403`.                        |
| Rail callback `POST /provider/{code}/callback` | No. WireMock only.                                                               |
| Webhook to a merchant                          | No. Receivers on the compose network only.                                       |
