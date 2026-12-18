---
title: "Tauri checkout: what it is made of"
description: The two packages and two native hosts in the plugin's directory.
status: partial
sources:
  - docs/adr/0023-tauri-checkout-plugin.md
skills:
  - vpay-sdks
---

# What it is made of {#what-it-is-made-of}

Part of [Tauri checkout](/checkout/tauri). Two packages ship from one directory, `sdks/tauri/tauri-plugin-vpay-checkout/`:

| Piece                            | What it is                                                                                                  |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `@vaam-apps/vpay-tauri-checkout` | The guest-JS package. It is **the whole state machine**: parse, pre-flight, stop URLs, the poll, the result |
| `tauri-plugin-vpay-checkout`     | The Rust crate: two commands, `show` and `dismiss`, plus the desktop host. Its own Cargo workspace          |
| `android/` (Kotlin)              | The Android host: opens the Custom Tab, reports the tab closing                                             |
| `ios/` (Swift)                   | The iOS host: opens the `SFSafariViewController`, reports Done or a swipe-away                              |

Next: [the hosts decide nothing](/checkout/tauri-hosts-rule).
