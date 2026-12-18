---
title: "Tauri checkout: how it relates to Flutter"
description: The Flutter plugin and the Tauri plugin, side by side.
status: partial
sources:
  - docs/adr/0023-tauri-checkout-plugin.md
skills:
  - vpay-sdks
---

# How it relates to Flutter and the hosted page {#how-it-relates-to-flutter-and-the-hosted-page}

Part of [Tauri checkout](/checkout/tauri).

| Question             | [Flutter plugin](/checkout/mobile)                                   | Tauri plugin                                        |
| -------------------- | -------------------------------------------------------------------- | --------------------------------------------------- |
| Decision record      | ADR-0021                                                             | ADR-0023, which inherits 0021's decisions unchanged |
| Where the payer pays | A native sheet; the browser only when a rail needs it (Orange Money) | Always vpay's hosted page, in the payer's browser   |
| Outcome              | Polled from `/v1/browser`                                            | Polled from `/v1/browser`, same terminal rule       |
| Result               | Five sealed classes                                                  | Five `kind`s                                        |
| Web fallback         | A `window.open` popup                                                | A `window.open` popup                               |
| Published            | No                                                                   | No                                                  |
