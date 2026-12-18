---
title: Status of the SDKs and plugins
description: Merchant SDK parity, the payer-device plugins, and the MVP.
status: partial
sources:
  - docs/status/mobile-tauri-plugin.md
skills:
  - vpay-docs-status
---

# Status of the SDKs and plugins

Part of [What works today](/guide/status).

**Merchant SDKs** (`sdks/rust`, `sdks/nodejs`): <Status s="partial" />. Parity is machine-checked in both directions. The gaps are dated, each with an owner. Since <Release /> both seal every call, the Node one through the Rust code compiled to WebAssembly, and neither speaks a bearer token. Both can create an intent with a payment-method type; neither can confirm one by type yet. See [status/merchant-sdks.md](vpay:docs/status/merchant-sdks.md) and [sdks/parity.md](vpay:docs/sdks/parity.md).

**Payer-device plugins** (`sdks/flutter`, `sdks/tauri`): <Status s="partial" />. Not merchant SDKs. `just ci` builds and tests neither, apart from the Tauri plugin's TypeScript half. The Tauri plugin (2026-09-22) has driven two checkouts to `succeeded` on an Android emulator and an iOS simulator, against a running vpay whose rail was WireMock. No physical device, and desktop has never run a checkout.

**An MVP:** <Status s="partial" />. Two of eight conditions met. It is not an MVP: see [the conditions](/guide/status-mvp).
