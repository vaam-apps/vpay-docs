---
title: "Flutter checkout plugin: store policy and what can go wrong"
description: The App Store and Play rule that keys on what is sold, and three failure modes.
status: partial
sources:
  - sdks/flutter
  - docs/adr/0021-flutter-checkout-plugin.md
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# App Store and Play policy, and what can go wrong

Part of [Flutter checkout plugin](/sdks/flutter).

The rule keys on **what is sold**, not on where the payment UI lives.

- Physical goods and services consumed outside the app must use a non-IAP method, and this plugin is one.
- Digital goods unlocked inside the app need the store's own in-app purchase, and opening a browser can itself be the violation.

The README quotes Apple's guidelines as read on 2026-09-13; it is not legal advice. See [Mobile checkout](/checkout/mobile).

## What can go wrong

- **The sheet does not close itself.** The browser surfaces cannot see a navigation, so the payer taps Done; the plugin then polls before answering.
- **Deep-link return is unverified everywhere.** Android App Links and Universal Links need an HTTPS origin serving the association files, which this repository cannot deploy. Every checkout today ends as a dismissal.
- **Chrome's first-run screen can intercept the checkout** on a device where Chrome has not finished onboarding.
