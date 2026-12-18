---
title: "Tauri checkout: the two rules"
description: A Tauri app is a payer's device, and the outcome is read from the API.
status: partial
sources:
  - docs/adr/0023-tauri-checkout-plugin.md
skills:
  - vpay-sdks
---

# The two rules {#the-two-rules}

Part of [Tauri checkout](/checkout/tauri).

**A Tauri app is a payer's device, not a merchant's server.** It holds a publishable key and one session's credentials, and nothing else: no merchant token, no private key, no `Authorization` header. `POST /v1/checkout/sessions` stays on the merchant's own server; the app is handed only the `url` that call returned.

**The outcome is read from the API, never from a URL.** The merchant controls `success_url`, so reaching it proves nothing. Only a poll of `GET /v1/browser/payment_intents/{id}` decides. And no window in the payment path is ever a WebView: rendering the payment form inside the app's own process would put the payer's input within that app's reach.
