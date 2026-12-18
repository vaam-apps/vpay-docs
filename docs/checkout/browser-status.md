---
title: Browser checkout status in this release
description: What is built, and that only an MTN sandbox payment ever met a real rail.
status: partial
sources:
  - docs/runbooks/live-sandbox-test.md
skills:
  - vpay-checkout
---

# Browser checkout status in this release

Part of [Browser checkout](/checkout/browser). Record: [browser-checkout.md § Status](vpay:docs/flows/browser-checkout.md#status). Also [the flow](vpay:docs/flows/browser-checkout.md) (decisions D1 to D5), the [package README](vpay:sdks/stripe-js/README.md) and [`examples/checkout-browser`](vpay:examples/checkout-browser/README.md), a plain-JS payer page with a 7-step walkthrough.

- **`/v1/browser` routes, uniform `404`, CORS, secrets.** <Status s="built" /> `browser_checkout.rs`: real Postgres, WireMock MTN, shipping router.
- **`@vaam-apps/vpay-stripe-js`.** <Status s="partial" /> Vitest against a `node:http` stub of `/v1/browser`. On npm since 2026-09-19.
- **`examples/checkout-browser` in a real browser.** <Status s="partial" /> `checkout.cy.ts` against the compose stack, MTN push only.
- **Redirect return trip via a checkout session.** <Status s="partial" /> `shop-hosted.cy.ts`, against a WireMock stub of Orange's page.

More: [the rest](/checkout/browser-status-more).
Nothing here has taken real money: the sandbox's test number settles by itself and no handset was prompted. See [the sandbox testing](/rails/mtn-momo-sandbox), [Hosted and embedded checkout](/checkout/hosted) and [Stripe compatibility](/api/stripe-compat). Skills: [vpay-sdks](skill:vpay-sdks).
