---
title: "Tauri checkout: status, what has never run"
description: A running vpay, a real rail, a device, and the CI gate.
status: partial
sources:
  - docs/status/verification/2026-09-22-tauri-plugin.md
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Status, what has never run

Part of [Status in this release](/checkout/tauri-status).

- **Against a running vpay** <Status s="partial" />: Three sessions, two paid, but on published `edge` images, not a build of the tree, and **no merchant webhook was verified**
- **A real rail, a physical device, store review** <Status s="unproven" />: The rail was WireMock: no MTN endpoint called, no money moved; Orange never exercised; no physical device; no App Store or Play review
- **Published package, CI gate for native code** <Status s="not-built" />: `publish = false`, npm package published by nothing; the Rust, Kotlin and Swift are in no `just ci` or `just verify` gate

No window has ever closed itself: every completed checkout ended with a person closing the sheet and the poll deciding. The full, dated record is [tauri-checkout.md § Status](vpay:docs/flows/tauri-checkout.md#status), [the plugin's status page](vpay:docs/status/mobile-tauri-plugin.md) and [the verification page](vpay:docs/status/verification/2026-09-22-tauri-plugin.md). Every gap is a dated ⛔ in the Tauri table of [docs/sdks/parity.md](vpay:docs/sdks/parity.md).
