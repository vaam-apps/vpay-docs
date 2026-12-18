---
title: "Stripe compatibility: what can go wrong"
description: Four traps when porting a Stripe integration.
status: partial
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# What can go wrong

Part of [Stripe compatibility](/sdks/stripe).

- **Porting a card flow.** Anything card-shaped is absent, not stubbed; plan a mobile-money flow instead.
- **Relying on Stripe's return parameters.** vpay adds none to `return_url`.
- **A wrong `checkoutBaseUrl`** does not fail loudly: it is the origin every embedded-checkout message is pinned to, so it silently accepts nothing.
- **Reading `stripe-should-retry: true`.** The suite observes only the `false` direction; the `true` direction cannot be staged without a test double.
