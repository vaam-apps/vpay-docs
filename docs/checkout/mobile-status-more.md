---
title: "Mobile checkout: status, the other platforms"
description: iOS, macOS, web, deep links, and a real rail or store review.
status: partial
sources:
  - docs/flows/mobile-checkout.md
  - docs/status/mobile-flutter-plugin.md
skills:
  - vpay-sdks
---

# Status, the other platforms

Part of [Status in this release](/checkout/mobile-status).

- **iOS** <Status s="partial" />: the browser surface was run on an iOS Simulator (2026-09-16); the native sheet was exercised on Android only.
- **macOS** <Status s="not-built" />: compiled by nobody; no dismissal signal.
- **Web** <Status s="partial" />: `flutter build web` and a platform test in real Chrome; the popup never walked end to end.
- **Deep-link return (App Links, Universal Links)** <Status s="unproven" />: wired, never driven; needs merchant-hosted association files.
- **A real rail, a device, a store review** <Status s="not-built" />: WireMock behind everything; the Android 21 / iOS 12 floor is untested.

The full, dated record is [mobile-checkout.md § Status](vpay:docs/flows/mobile-checkout.md#status) and [the plugin's status page](vpay:docs/status/mobile-flutter-plugin.md).
