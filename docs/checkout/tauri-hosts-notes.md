---
title: "Tauri checkout: Android, iOS and desktop"
description: What each host does and cannot do.
status: partial
sources:
  - docs/flows/tauri-checkout.md
  - docs/adr/0023-tauri-checkout-plugin.md
skills:
  - vpay-sdks
---

# Android, iOS and desktop

Part of [Per platform](/checkout/tauri-hosts).

- **Android** declares no `<intent-filter>` of its own, because a hostless `https` filter would claim every https URL on the device. For a deep-link return, the merchant declares one for their own verified host against `dev.vpay.tauri.checkout.VpayCheckoutAppLinkActivity` and serves an `assetlinks.json` there.
- **iOS cannot report `stopUrlReached` at all.** Tauri v2.11.6 gives a Swift plugin no app-delegate hook, and Tauri's own `deep-link` plugin ships no iOS code. Every iOS checkout therefore ends `dismissed` when the payer taps Done or swipes the sheet away. Because a dismissal polls before it answers, that is still correct, just slower. The iOS floor is 15.0.
- **Desktop has no dismissal signal, by decision.** Handing a URL to the default browser leaves the app no handle on the window, and a "the app regained focus" signal is not "the payer finished" (the Flutter macOS host shipped one and removed it). A desktop app that never calls `dismiss()` waits out the 5-second budget and gets `pending`. Whether a desktop host should exist at all is one of ADR-0023's open questions.
- **The plain-browser popup** accepts a `vpay:complete` message only from its own origin **and** its own popup window, and reads no outcome off it.
