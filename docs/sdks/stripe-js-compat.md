---
title: "Stripe compatibility: what is and is not compatible"
description: How the browser client maps to Stripe.js, and what is never compatible.
status: built
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# What is and is not compatible

Part of [The browser client](/sdks/stripe-js).

<!-- prettier-ignore -->
| Stripe.js | `@vaam-apps/vpay-stripe-js` |
| --- | --- |
| `loadStripe(pk)` | `loadStripe(pk, { baseUrl, checkoutBaseUrl? })`: no `<script>` downloaded |
| `retrievePaymentIntent`, `confirmPayment`, `handleNextAction` | same signatures (`confirmPayment` minus `elements`) |
| none | `confirmMobileMoneyPayment`, `waitForPaymentIntent` |
| `createEmbeddedCheckoutPage` | `initEmbeddedCheckout`: frames **vpay's own** checkout page |
| none | `retrieveCheckoutSession`, `openCheckoutPopup`, `notifyCheckoutOpener` |

**Never compatible, by construction:** Elements, cards, 3DS, the Payment Element, Link, Payment Request / Apple Pay / Google Pay, `confirmCardPayment`, `createPaymentMethod`, ConfirmationTokens, SetupIntents.

Each depends on card data or a `js.stripe.com` iframe. A missing method is a compile error on the merchant's page rather than a plausible failure at the till.

More: [Checkout and redirects](/sdks/stripe-js-checkout).
