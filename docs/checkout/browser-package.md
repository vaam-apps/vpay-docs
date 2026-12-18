---
title: What the vpay Stripe.js package offers
description: Stripe.js-shaped methods, and what is absent by construction.
status: partial
sources:
  - sdks/stripe-js
skills:
  - vpay-sdks
---

# What the package offers

Part of [Browser checkout](/checkout/browser). `@vaam-apps/vpay-stripe-js`, against Stripe.js:

- `loadStripe(pk, { baseUrl, checkoutBaseUrl? })`: `baseUrl` is required.
- `retrievePaymentIntent(clientSecret)`, `confirmPayment({ clientSecret, confirmParams, redirect })` (minus `elements`) and `handleNextAction({ clientSecret })`: same as Stripe.
- vpay's own: `confirmMobileMoneyPayment(clientSecret, { type, msisdn })`, `waitForPaymentIntent(clientSecret, { timeoutMs, intervalMs })`, `retrieveCheckoutSession(clientSecret)`, `openCheckoutPopup({ fetchCheckoutUrl, onComplete, onCancel })`, `notifyCheckoutOpener({ session, status })`.
- `initEmbeddedCheckout({ fetchClientSecret, onComplete })` in place of `createEmbeddedCheckoutPage(...)`: vpay's own page.

More: [the rail on the intent, and what is absent](/checkout/browser-package-details).
More: [secret checks](/checkout/browser-secret-check).
