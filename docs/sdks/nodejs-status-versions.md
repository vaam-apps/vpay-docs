---
title: "Node.js SDK: status by version"
description: What each recent SDK release added, and how it is proven.
status: built
sources:
  - sdks/nodejs
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Status by version

Part of [Status in this release](/sdks/nodejs-status).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| An empty or all-dots path `id` refused before any request (v0.9.1) | <Status s="built" /> | four ✅ rows in the matrix's "Request validation" |
| Every local refusal is a `VpayInvalidParamsError` (v0.10.0) | <Status s="built" /> | a ✅ row; no longer a `TypeError`, so a breaking change |
| `mtn_wallet` and `orange_wallet` on a create (v0.12.0) | <Status s="built" /> | a ✅ row; the same body byte for byte as the Rust SDK's |
| `payment_method_details` on a `PaymentIntent` (v0.14.0) | <Status s="built" /> | a ✅ row: decodes both shapes and a server that omits the key |
| Confirm by payment-method type, or pinned to a rail | <Status s="not-built" /> | a dated ⛔ row: `ConfirmPaymentIntentParams` names rail codes only |

The full record is the Node column of [docs/sdks/parity.md](vpay:docs/sdks/parity.md) and the package's own [README](vpay:sdks/nodejs/README.md).

## Go deeper

- [examples/merchant-node/index.mjs](vpay:examples/merchant-node/index.mjs) and [examples/merchant-stripe-node](vpay:examples/merchant-stripe-node)
- [SDK overview](/sdks/) and [Rust SDK](/sdks/rust)
