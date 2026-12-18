---
title: "Stripe compatibility: the return trip"
description: How a redirect rail returns the payer, with and without a Checkout Session.
status: partial
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# The return trip

Part of [Checkout and redirects](/sdks/stripe-js-checkout).

The return trip itself is wired: vpay mounts `/provider/{code}/callback` and tells the rail a per-charge `return_url`.

- **Under a Checkout Session** that is vpay's own return page. A real browser has walked the whole Orange round trip in `shop-hosted.cy.ts`, against Orange's WireMock stub, not Orange.
- **Without a session**, the payer lands on **your** `return_url`, and you learn the outcome from `retrievePaymentIntent`, never from the fact that they came back ([Browser checkout](/checkout/browser)).
