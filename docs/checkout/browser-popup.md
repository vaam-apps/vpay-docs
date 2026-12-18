---
title: The checkout popup
description: openCheckoutPopup opens the hosted page in a window the merchant's page owns.
status: unproven
sources:
  - docs/flows/browser-checkout.md
skills:
  - vpay-checkout
---

# The popup {#popup}

Part of [Browser checkout](/checkout/browser). `openCheckoutPopup` opens vpay's **hosted** page in a top-level window the merchant's page owns, instead of navigating the payer's tab. The session is an ordinary hosted one (`success_url` and `cancel_url`), so a payer whose popup is blocked can fall back to a redirect with the same session. vpay's page treats a popup as a third kind of peer: it posts `vpay:complete` to the opener, at most once, and only to an origin it could pin from the merchant's `checkout_origins`.

::: warning Never opened for real
The popup is proven by unit cases against **stub windows** only: jsdom implements neither `window.open` nor cross-window `postMessage`. No test in vpay opens a real popup.
:::
