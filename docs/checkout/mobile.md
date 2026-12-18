---
title: Mobile checkout
description: The vpay_checkout_flutter plugin and how far it is proven.
status: partial
sources:
  - docs/flows/mobile-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Mobile checkout

`vpay_checkout_flutter` is a Flutter plugin that lets a merchant's app take a mobile-money payment without ever holding a merchant credential. In <Release /> it renders the checkout as a **native Flutter sheet** over the merchant's app, hands off to the payer's own browser only when a rail needs the payer on the rail's own site (Orange Money), and reports a typed result that it reads **from vpay's API, never from a URL**. It is a payer surface, like [browser checkout](/checkout/browser), not a merchant SDK. Agents load [vpay-sdks](skill:vpay-sdks).

::: warning Not published, not in CI
The plugin is consumed by `path:` dependency; its README says "not published yet". None of its recipes is in `just ci`; every rail behind every run was a WireMock stub. [Detail](/checkout/mobile-status).
:::

- [The two rules](/checkout/mobile-rules)
- [Using it](/checkout/mobile-using), [the five results](/checkout/mobile-results)
- [What happens, in order](/checkout/mobile-flow), [resolving](/checkout/mobile-flow-more)
- [Why a browser, never a WebView](/checkout/mobile-webview)
- [App Store and Play policy](/checkout/mobile-policy), [what can go wrong](/checkout/mobile-problems)
- Status: [in this release](/checkout/mobile-status), [the rest](/checkout/mobile-status-more)
- [Go deeper](/checkout/mobile-deeper)
