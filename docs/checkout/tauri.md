---
title: Tauri checkout
description: vpay's hosted page in the payer's own browser, from a Tauri v2 app.
status: partial
sources:
  - docs/flows/tauri-checkout.md
skills:
  - vpay-sdks
---

# Tauri checkout

`tauri-plugin-vpay-checkout` lets a Tauri v2 app take a payment from a payer without the app ever holding a merchant credential. It opens vpay's [hosted checkout page](/checkout/hosted) in the **payer's own browser** (a Custom Tab on Android, an `SFSafariViewController` on iOS, the default browser on desktop) and answers the app with a typed result once the payment intent has actually settled, read **from vpay's API, never from a URL**. Its JavaScript half also runs in a plain browser, where it opens a `window.open` popup. It is a payer surface, like the [Flutter plugin](/checkout/mobile), not a merchant SDK. Agents load [vpay-sdks](skill:vpay-sdks).

::: warning New, not published, mostly ungated
Not on a registry, and no gate compiles the Rust, Kotlin or Swift. [Detail](/checkout/tauri-status).
:::

- [What it is made of](/checkout/tauri-pieces), [the hosts](/checkout/tauri-hosts-rule), [the two rules](/checkout/tauri-rules)
- [Using it](/checkout/tauri-using), [results](/checkout/tauri-results), [the crate](/checkout/tauri-install)
- [The flow and each platform](/checkout/tauri-platforms)
- [How it relates to Flutter](/checkout/tauri-compare)
- Status: [in this release](/checkout/tauri-status), [other parts](/checkout/tauri-status-more), [never run](/checkout/tauri-status-last)
- [Go deeper](/checkout/tauri-deeper)
