---
title: "Node.js SDK: status in this release"
description: What of the Node.js SDK is built, partial, unproven or not built.
status: partial
sources:
  - sdks/nodejs
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Status in this release

Part of [Node.js SDK](/sdks/nodejs).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Sealing and opening, through `sdks/rust/wasm` | <Status s="built" /> | `client.test.ts` (121), `sealer.test.ts` (14), `stripe-http-client.test.ts` (19) |
| `/v1` resource methods | <Status s="built" /> | every method's wire shape pinned; byte-identical to the Rust SDK |
| Stripe `httpClient` | <Status s="built" /> | its own 19 cases; `sdks/stripe-compat` runs it in CI's `e2e` job, no count recorded since the change |
| A bearer-token mode | <Status s="not-built" /> | deleted with the signed transport; VPA-6 |
| Refunds and invoices against a running vpay | <Status s="partial" /> | live suites green against WireMock rails; no refund ever settles |
| Checkout sessions, customers, account holders against a running vpay | <Status s="unproven" /> | stub-only (dated ⛔ rows) |
| Retries, `request-id`, `stripe-should-retry`, `events.retrieve` | <Status s="not-built" /> | dated ⛔ rows in the parity matrix |

More rows, by release: [changes by version](/sdks/nodejs-status-versions).
