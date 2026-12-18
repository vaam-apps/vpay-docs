---
title: "Stripe compatibility: status in this release"
description: What of the browser client and the compat suite is built, partial or unproven.
status: partial
sources:
  - sdks/stripe-js
  - docs/flows/browser-checkout.md
  - sdks/stripe-compat
skills:
  - vpay-sdks
  - vpay-checkout
---

# Status in this release

Part of [Stripe compatibility](/sdks/stripe).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| `vpay-stripe-js` payment-intent half | <Status s="built" /> | unit-tested on a `node:http` stub; Cypress drives `examples/checkout-browser` to `succeeded` (observed locally) |
| `vpay-stripe-js` embedded checkout | <Status s="partial" /> | jsdom and stub suites; a Cypress spec completes a payment inside the embedded page |
| `vpay-stripe-js` popup | <Status s="unproven" /> | stub windows only; never driven by a real browser (dated ⛔) |
| `vpay-stripe-js` package suite against a running vpay | <Status s="unproven" /> | its own suite is stub-only (dated ⛔) |
| Real sandbox payment evidence | <Status s="partial" /> | over seven MTN **sandbox** payments on 2026-09-15; one used `examples/checkout-browser` |
| `sdks/stripe-compat` against a real stack | <Status s="partial" /> | runs in CI's `e2e (compose)`; rails and receiver are WireMock |
| `stripe-should-retry: true`, `stripe.events.list()` | <Status s="unproven" /> | not observed / untested |

The measured count of 25 cases predates the move to the sealing `httpClient`, which was not run against a stack where it was written.

More: [go deeper](/sdks/stripe-more).
