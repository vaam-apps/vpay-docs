---
title: "Mobile checkout: why a browser, never a WebView"
description: The WebView was removed on every platform, and what that cost.
status: partial
sources:
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
---

# Why a browser, and never a WebView {#why-a-browser-and-never-a-webview}

Part of [Mobile checkout](/checkout/mobile). The plugin once rendered the payment page in an in-app WebView. That was removed on every platform: a WebView runs inside the merchant app's own process, where JavaScript evaluation, the cookie store and navigation delegates are reachable to code the merchant controls. A separate browser process cannot be inspected that way, and the payer sees a real URL bar. The page gets no JavaScript bridge and no native peer.

**The cost:** no host can watch a navigation any more, so reaching a stop URL can only arrive as an incoming deep link (Android App Link, iOS or macOS Universal Link). That needs a merchant-hosted `assetlinks.json` / `apple-app-site-association` that vpay cannot deploy, so it is **unverified on every platform**. Every checkout today ends as a dismissal (the payer taps Done), and the poll is what makes that correct. On macOS there is no dismissal signal at all unless a Universal Link arrives or the app calls `dismiss()`.

Cards are out of scope: the sheet collects a phone number and nothing else, and an unknown field kind from the server (`"card"` included) is never rendered.
