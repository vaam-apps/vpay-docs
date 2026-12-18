---
title: "Mobile checkout: App Store and Play policy"
description: Which store rules apply, by what the merchant sells.
status: partial
sources:
  - docs/flows/mobile-checkout.md
skills:
  - vpay-checkout
---

# App Store and Play policy {#app-store-and-play-policy}

Part of [Mobile checkout](/checkout/mobile). The rule keys on **what is sold**, not on where the payment UI lives. A merchant selling physical goods or real-world services is required by Apple's App Store Review Guidelines 3.1.3(e) to use a method other than in-app purchase, which is what this plugin is. A merchant unlocking something **inside** the app (subscriptions, credits, premium content) falls under 3.1.1, and opening a browser does not move it out; outside the US storefront, 3.1.1(a) can make the browser hand-off itself the violation. This is vpay's reading of the guidelines on 2026-09-13, not legal advice. The [flow document](vpay:docs/flows/mobile-checkout.md) has the quotes.
