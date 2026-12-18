---
title: "Mobile checkout: the two rules"
description: A Flutter app is a payer's device, and the outcome is polled.
status: partial
sources:
  - docs/adr/0021-flutter-checkout-plugin.md
skills:
  - vpay-sdks
---

# The two rules {#the-two-rules}

Part of [Mobile checkout](/checkout/mobile).

**A Flutter app is a payer's device, not a merchant's server.** It holds a publishable key and one session's credentials: no merchant token, no private key, no `Authorization` header, ever. `POST /v1/checkout/sessions` stays on the merchant's own server, exactly as for the web; the plugin is handed only the session `url` that call returned.

**The outcome is polled, never read off a navigation.** The merchant controls `success_url`, so reaching it proves nothing. Only `GET /v1/browser/payment_intents/{id}` decides. A dismissed sheet triggers a short poll **before** anything is reported, because a payer who closes the sheet fifteen seconds after approving an MTN push has not cancelled.
