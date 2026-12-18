---
title: Browser checkout on redirect rails
description: vpay appends nothing to your return_url.
status: partial
sources:
  - docs/flows/browser-checkout.md
skills:
  - vpay-checkout
---

# Redirect rails

Part of [Browser checkout](/checkout/browser). `confirmPayment` follows Stripe.js's rule: when the rail answers with `next_action.redirect_to_url` and `redirect` is not `'if_required'`, the browser navigates and the promise never settles. **vpay appends nothing to your `return_url`**: none of Stripe's `payment_intent`, `payment_intent_client_secret` or `redirect_status`. A page handling the return trip carries its own state and calls `retrievePaymentIntent` to learn the outcome.

A merchant integrating a redirect rail **directly** (no checkout session) still lands the payer on its own `return_url` and must poll from there. A checkout session removes that work: vpay's page receives the payer on its own return page.
