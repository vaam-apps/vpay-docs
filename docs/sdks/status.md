---
title: "SDKs: status in this release"
description: What of the SDKs is built, partial or unproven, and two gaps in vpay.
status: partial
sources:
  - docs/status/merchant-sdks.md
skills:
  - vpay-sdks
---

# Status in this release

Part of [SDKs](/sdks/).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| Parity gate, both directions and per column | <Status s="built" /> | `cargo xtask verify-sdk-parity` in `just verify` |
| Merchant SDKs against a running vpay | <Status s="partial" /> | signing proven against the real layer and router; live suites for refunds and invoices are CI's `e2e` job; most cases use stubs |
| Browser client and Flutter plugin | <Status s="partial" /> | stubs and, in parts, a live compose stack |
| Tauri plugin | <Status s="partial" /> | two checkouts to `succeeded` on an iOS Simulator and an Android emulator, WireMock rail; its Rust, Kotlin and Swift are in no gate |
| Any SDK in the path of a real rail call | <Status s="unproven" /> | see [evidence](/sdks/live-evidence); no other rail, no production |

Two gaps in vpay itself: [balance and refunds](/sdks/status-gaps).

See [docs/status.md](vpay:docs/status.md) and [the gap ledger](vpay:docs/sdks/parity.md#gap-ledger). Also: [ADR-0015](vpay:docs/adr/0015-sdk-parity.md), [signed-transport.md](vpay:docs/flows/signed-transport.md), [merchant-auth.md](vpay:docs/flows/merchant-auth.md), [Parity of these docs](/about/parity).
