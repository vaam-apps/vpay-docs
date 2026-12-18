---
title: "Stripe compatibility: checkout and redirects"
description: What ports from Stripe's Checkout, payment_method_details, and the return trip of a redirect rail.
status: partial
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Checkout and redirects

Part of [What is and is not compatible](/sdks/stripe-js-compat).

Stripe's own Checkout does _not_ port by changing an import: vpay's session object is its own (no `line_items`, `mode` or `amount_total`).

What does port is the embedded handle: `{ mount, unmount, destroy }` is assignable to Stripe's `StripeEmbeddedCheckout` in both directions, pinned by a compile-time test. So does the `PaymentIntentResult` narrowing idiom.

Since v0.14.0 a `PaymentIntent` also carries `payment_method_details`, a key Stripe.js's own type does not have: `null` until the intent has a charge, then `{ type, rail }`. The package types it as an optional `PaymentMethodDetails`, because an older vpay omits it.

## Redirect rails

They follow Stripe.js: on `next_action.redirect_to_url` the page navigates and the promise never settles, unless you pass `redirect: 'if_required'`.

vpay appends **nothing** to your `return_url`, none of Stripe's `payment_intent` / `redirect_status` parameters. The return page must carry its own state and call `retrievePaymentIntent`.

More: [the return trip](/sdks/stripe-js-return).
