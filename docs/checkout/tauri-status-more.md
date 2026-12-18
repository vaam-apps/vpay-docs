---
title: "Tauri checkout: status, the other parts"
description: iOS, stop URLs, desktop, the popup and what has never run.
status: partial
sources:
  - docs/status/mobile-tauri-plugin.md
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Status, the other parts

Part of [Status in this release](/checkout/tauri-status).

- **iOS host** <Status s="partial" />: On an iPhone 17 simulator: one checkout to `succeeded`, one unpaid swipe-away to `pending`. Dismiss-from-the-app could not be driven
- **`stopUrlReached` on Android** <Status s="unproven" />: Wired through an App Link, never fired: it needs a merchant-verified host serving `assetlinks.json`, which vpay cannot deploy
- **`stopUrlReached` on iOS and desktop** <Status s="not-built" />: Unreachable on iOS with tauri-v2.11.6; not implemented on desktop
- **Desktop checkout** <Status s="unproven" />: The desktop binary builds and launches; `open::that_detached` has never executed and no desktop checkout has run
- **Plain-browser popup** <Status s="unproven" />: Tested against a hand-rolled `Window` only; never run in a real browser

More rows: [what has never run](/checkout/tauri-status-last).
