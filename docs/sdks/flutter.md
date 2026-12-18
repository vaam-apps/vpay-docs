---
title: "Flutter checkout plugin"
description: The vpay_checkout_flutter payer plugin, and where each topic is written.
status: partial
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Flutter checkout plugin

`vpay_checkout_flutter` (in `sdks/flutter/vpay_checkout_flutter`) is a **payer-facing** plugin for Flutter apps. It never creates a payment: your server creates the Checkout Session with a [merchant SDK](/sdks/) and hands the app the session `url`.

The plugin then runs the payment on the device and returns a typed result once the payment intent has _actually_ settled. That is decided by asking vpay, never by where a browser ended up ([ADR-0021](vpay:docs/adr/0021-flutter-checkout-plugin.md)).

Agents working on this plugin should load [vpay-sdks](skill:vpay-sdks); for the checkout page it opens, [vpay-checkout](skill:vpay-checkout).

::: warning Not published, and no CI gate runs it
Add it by path (`vpay_checkout_flutter: path: …/sdks/flutter/vpay_checkout_flutter`): it is not on pub.dev. None of its `just` recipes (`install-flutter`, `analyze-flutter`, `test-flutter`) is in `just ci`; a human runs them.
:::

Start with [poll, never trust a URL](/sdks/flutter-poll).
