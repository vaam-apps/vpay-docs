---
title: "Flutter checkout plugin: browser surfaces"
description: The browser surface the plugin opens on Android, iOS, macOS and the web.
status: partial
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Browser surfaces

Part of [Opening a checkout](/sdks/flutter-open).

<!-- prettier-ignore -->
| Platform | Browser surface |
| --- | --- |
| Android | Partial (bottom-sheet) Custom Tab, `androidx.browser` |
| iOS | `SFSafariViewController` at a `.large()` detent, iOS 15 floor |
| macOS | `NSWorkspace.open`: the default browser, and no dismissal signal at all |
| Web | a `window.open` popup, origin- and source-pinned `postMessage` |
