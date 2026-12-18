---
title: "Stripe compatibility"
description: The two Stripe-shaped pieces of vpay's SDK family, and where each topic is written.
status: partial
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
  - sdks/stripe-compat
  - docs/flows/stripe-sdk-compat.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# Stripe compatibility

vpay's API is Stripe-shaped, so two Stripe-flavoured pieces sit in its SDK family. They answer different questions.

- **`@vaam-apps/vpay-stripe-js`** is a browser client for the _payer's_ page, shaped like Stripe.js so checkout code ports over.
- **`sdks/stripe-compat`** ships nothing. It is a conformance suite proving that a _merchant's_ server code written against the official `stripe` Node package works against a real vpay once the Node SDK's sealing `httpClient` is plugged in.

The server-side half of that story is on [Node.js SDK: the official Stripe SDK](/sdks/nodejs-stripe) and [Stripe-shaped API](/api/stripe-compat).

Agents working on either should load [vpay-sdks](skill:vpay-sdks); for the payer surface and checkout page, [vpay-checkout](skill:vpay-checkout).

Start with [the browser client](/sdks/stripe-js) or [the suite](/sdks/stripe-suite).
