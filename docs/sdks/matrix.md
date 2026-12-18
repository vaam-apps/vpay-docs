---
title: "SDKs: the parity matrix, transport"
description: Parity of sealing, key handling, tokens and retries across the two merchant SDKs.
status: partial
sources:
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# The matrix: transport

Part of [SDKs](/sdks/). Counts are not given here on purpose: read [the matrix itself](vpay:docs/sdks/parity.md). This is its shape at <Release />.

<!-- prettier-ignore -->
| Area | `sdks/rust` | `sdks/nodejs` |
| --- | --- | --- |
| Every call sealed, every answer opened under the pinned `{current, next}` keys (new in <Release />) | ✅ natively | ✅ through the Rust code compiled to WebAssembly |
| A key held outside the process (a KMS or HSM signer); no redirect followed; an 8 MiB answer bound | ✅ | ✅ |
| A bearer-token mode, for a deployment that permits tokens | none; the token rows were removed, and VPA-6 is planned | the same |
| Retries of any kind, a refused `401` included | ⛔ none, deliberately | ⛔ none, deliberately |
| A sealing `httpClient` for the official Stripe SDK | ⛔ `async-stripe` has no seam for a transport that signs | ✅ |
| `request-id` surfaced, `stripe-should-retry` read | ⛔ | ⛔ |

More rows: [resources](/sdks/matrix-resources) and [diagnostics](/sdks/matrix-diagnostics).
