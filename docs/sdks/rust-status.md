---
title: "Rust SDK: status in this release"
description: What of the Rust SDK is built, partial, unproven or not built.
status: partial
sources:
  - sdks/rust
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Status in this release

Part of [Rust SDK](/sdks/rust).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Sealing and opening | <Status s="built" /> | `tests/signing.rs` against the real layer (13 cases) |
| `/v1` resource methods | <Status s="built" /> | every method's wire shape pinned; byte-identical to Node |
| Empty or all-dots path `id` refused | <Status s="built" /> | since v0.9.1, on all twenty-one id-taking methods; four ✅ rows |
| `MtnWallet` and `OrangeWallet` on a create | <Status s="built" /> | since v0.12.0; the same body byte for byte as Node's |
| `payment_method_details` on a `PaymentIntent` | <Status s="built" /> | since v0.14.0: both shapes, and a server that omits the key |
| Refunds and invoices against a running vpay | <Status s="partial" /> | live suites against WireMock rails; no refund ever settles |
| A bearer-token mode | <Status s="not-built" /> | deleted with the signed transport; VPA-6 |
| Confirm by payment-method type, or pinned | <Status s="not-built" /> | a dated ⛔ row: rail variants only |
| TLS verification | <Status s="unproven" /> | no test serves TLS |

More: [not built](/sdks/rust-status-gaps).
