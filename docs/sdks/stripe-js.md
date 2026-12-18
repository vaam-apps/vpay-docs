---
title: "Stripe compatibility: the browser client"
description: Why @vaam-apps/vpay-stripe-js exists and how to install it.
status: built
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
skills:
  - vpay-sdks
  - vpay-checkout
---

# `@vaam-apps/vpay-stripe-js`: the browser client

Part of [Stripe compatibility](/sdks/stripe).

`@stripe/stripe-js` cannot be pointed at another API: it has no base-URL option and its loader hard-codes `js.stripe.com`. So this is vpay's own package, **drop-in shaped**, speaking vpay's `/v1/browser` routes.

It has zero runtime dependencies, is ESM, and is TypeScript strict. It never holds a merchant key: it authenticates with a publishable key and the intent's `client_secret`, which your server obtained from a [merchant SDK](/sdks/).

It has been on the npm registry since 2026-09-19. `release.yml`'s `publish-stripe-js-sdk` job publishes it on every `v*` tag. Inside the vpay workspace it is a `workspace:*` dependency:

```bash
pnpm add @vaam-apps/vpay-stripe-js
```

Next: [using it](/sdks/stripe-js-usage).
