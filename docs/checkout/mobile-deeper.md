---
title: "Mobile checkout: go deeper"
description: The Tauri plugin, and where the plugin's own documents are.
status: partial
sources:
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
---

# Go deeper {#go-deeper}

Part of [Mobile checkout](/checkout/mobile).

::: tip Building with Tauri v2 instead?
`tauri-plugin-vpay-checkout` is the same payer surface for Tauri v2 apps on Android, iOS, desktop and the plain web. It inherits this plugin's decisions unchanged (publishable key only, the outcome polled and never read off a URL, no WebView), but it has no native sheet: it always opens vpay's hosted page in the payer's own browser. See [Tauri checkout](/checkout/tauri).
:::

- [The mobile checkout flow](vpay:docs/flows/mobile-checkout.md)
- [ADR-0021: a Flutter checkout plugin, a payer surface, polling never a URL](vpay:docs/adr/0021-flutter-checkout-plugin.md)
- [The plugin's README](vpay:sdks/flutter/vpay_checkout_flutter/README.md): setup, theming, the five results
- [The plugin's status page](vpay:docs/status/mobile-flutter-plugin.md)
- [Hosted and embedded checkout](/checkout/hosted), the page the redirect leg lands on; [Flutter SDK](/sdks/flutter)
- [Tauri checkout](/checkout/tauri), with [ADR-0023](vpay:docs/adr/0023-tauri-checkout-plugin.md)
- Skills: [vpay-sdks](skill:vpay-sdks), [vpay-checkout](skill:vpay-checkout)
