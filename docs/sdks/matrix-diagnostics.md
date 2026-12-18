---
title: "SDKs: the parity matrix, diagnostics"
description: Parity of local refusals, webhook verification and secret handling.
status: partial
sources:
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# The matrix: refusals, webhooks and secrets

Part of [The matrix: transport](/sdks/matrix).

<!-- prettier-ignore -->
| Area | `sdks/rust` | `sdks/nodejs` |
| --- | --- | --- |
| An empty or all-dots path `id` refused before any request (v0.9.1) | ✅ | ✅ |
| Every local refusal is the SDK's own error type, caught with the rest | ✅ `Error::InvalidParams` | ✅ `VpayInvalidParamsError` since v0.10.0 (a bare `TypeError` before) |
| Webhook verification | ✅ | ✅, but a verified-but-undecodable body is not a distinct error ⛔ |
| `client_secret` kept out of diagnostic output | ✅ | ⛔ on `PaymentIntent`; ✅ on Checkout Sessions |
| Exercised against a running vpay | ✅ refunds and invoices; ⛔ checkout sessions, customers, account holders | same as Rust |

What "against a running vpay" means: [evidence](/sdks/live-evidence).
