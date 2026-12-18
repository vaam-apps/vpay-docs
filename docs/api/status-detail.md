---
title: "Merchant API: status detail"
description: The evidence behind each status row of the merchant API.
status: partial
sources:
  - docs/status/backend.md
skills:
  - vpay-merchant-api
---

# Status detail

Part of [Status in this release](/api/status).

- Signed `/v1`: see [Signed requests](/api/signed-status).
- MCP: see [MCP for agents](/api/mcp).
- Payment intents: over seven MTN sandbox payments succeeded and Notch Pay's sandbox took six.
- Routing: one provisional score component; the outcome is on `/v1` since v0.14.0, the decision is not.

The full record is [docs/api/README.md](vpay:docs/api/README.md) and [docs/status/backend.md](vpay:docs/status/backend.md).

## Go deeper

- [RFC-0003: refunds and their destinations](vpay:docs/rfc/0003-refunds-destinations-and-the-first-ledger-postings.md)
- [Raw HTTP walkthrough, over a sealing CLI](vpay:examples/merchant-curl/README.md)

## The rails

The rails behind the money-moving routes have only been WireMock stubs, apart from over seven successful MTN **sandbox** payments on 2026-09-15 and six test-mode payments through Notch Pay's **sandbox** on 2026-10-21 and -22.
