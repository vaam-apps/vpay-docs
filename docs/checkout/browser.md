---
title: Browser checkout
description: A payer's browser confirms and watches a payment with a publishable key and the intent's client_secret.
status: partial
sources:
  - docs/flows/browser-checkout.md
  - sdks/stripe-js
skills:
  - vpay-checkout
  - vpay-sdks
---

# Browser checkout

A payer's browser must confirm a payment and watch it settle without a merchant credential. As in Stripe, the browser holds a **publishable key**, which names the tenant and authorises nothing, and the PaymentIntent's own **`client_secret`**, which authorises that one intent. `/v1/browser` is the small surface that accepts them, with `@vaam-apps/vpay-stripe-js` as its Stripe.js-shaped client. [Hosted checkout](/checkout/hosted) is built on it. Agents load [vpay-checkout](skill:vpay-checkout).

::: info Why not Stripe.js itself?
`@stripe/stripe-js` cannot be pointed at another API: it has no base-URL option and its loader hardcodes `https://js.stripe.com`. So vpay ships a Stripe.js-_shaped_ package, on npm since 2026-09-19 (`pnpm add @vaam-apps/vpay-stripe-js`), published by vpay's release workflow on each tag. In the vpay workspace it is a `workspace:*` dependency.
:::

- [The credential model](/checkout/browser-credentials), [the routes](/checkout/browser-routes)
- [A direct integration](/checkout/browser-integration), [what the package offers](/checkout/browser-package)
- [Redirect rails](/checkout/browser-redirect), [embedded checkout](/checkout/browser-embedded), [the popup](/checkout/browser-popup)
- [What can go wrong](/checkout/browser-problems), [status](/checkout/browser-status)
