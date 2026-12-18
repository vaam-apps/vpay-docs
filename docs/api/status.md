---
title: "Merchant API: status in this release"
description: What is built, partial, unproven or not built on the merchant API at the locked release.
status: partial
sources:
  - docs/api/README.md
  - docs/status/backend.md
skills:
  - vpay-merchant-api
---

# Status in this release

Part of [Merchant API](/api/).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Signed `/v1`, and the coarse `401` | <Status s="built" /> | `signed_transport.rs` over a real router and Postgres |
| A bearer token beside it | <Status s="partial" /> | router and fixture tests; the round trip against real tables is CI's |
| The merchant MCP endpoint | <Status s="partial" /> | nine tools over a real Postgres and OP, opt-in, no pod |
| Payment intents, checkout sessions | <Status s="partial" /> | real routes and rows; other rail evidence is stub-based |
| Payment-method types and routing | <Status s="partial" /> | WireMock and a real Postgres; no SDK support |
| Customers, invoices, events | <Status s="built" /> | container-backed integration suites |
| Idempotency | <Status s="built" /> | each case is a named integration test on a real Postgres |
| Refunds | <Status s="unproven" /> | no rail has ever refunded; nothing settles `pending` |
| `GET /v1/balance` | <Status s="not-built" /> | honest `404` |
| Rate limiting on `/v1` or `/v1/oauth/token` | <Status s="not-built" /> | left to an ingress nothing here verifies |
