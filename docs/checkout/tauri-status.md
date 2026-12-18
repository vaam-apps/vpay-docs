---
title: "Tauri checkout: status in this release"
description: New, not published, mostly ungated, and the first four parts.
status: partial
sources:
  - docs/status/mobile-tauri-plugin.md
  - docs/status/verification/2026-09-22-tauri-plugin.md
skills:
  - vpay-sdks
---

# Status in this release {#status-in-this-release}

Part of [Tauri checkout](/checkout/tauri). More: [the other parts](/checkout/tauri-status-more), [what has never run](/checkout/tauri-status-last).

::: warning New, not published, mostly ungated
The plugin landed on 2026-09-22 and was first released in v0.5.0. Neither half is on a registry: `pnpm add @vaam-apps/vpay-tauri-checkout` 404s, and the crate is `publish = false`. You consume it from a checkout of the vpay repository. Only its TypeScript half is in CI; **no gate compiles the Rust, the Kotlin or the Swift**. Two real checkouts have run, on simulators, against a vpay whose rail was a WireMock stub. Its decision record, [ADR-0023](vpay:docs/adr/0023-tauri-checkout-plugin.md), is still _Proposed_.
:::

- **Guest-JS state machine** <Status s="built" />: 71 vitest cases across 8 files, 0 skipped; typecheck, lint and tests reach it through `pnpm -r` in CI. Every `fetch` and `Window` is injected
- **Rust crate and desktop state machine** <Status s="partial" />: Builds, clippy-clean, 19 unit tests + 1 doctest, run by hand; no gate compiles it
- **Android host** <Status s="partial" />: One checkout to `succeeded` on an API 36 emulator. Chrome showed the tab **full-height**, declining the partial sheet. No gate builds the Kotlin
