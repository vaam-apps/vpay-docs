---
title: Browser checkout session routes
description: The browser reads of a session, and how a session's customer reaches its intent.
status: built
sources:
  - docs/adr/0025-session-customer-onto-intent.md

skills:
  - vpay-checkout
---

# Browser checkout session routes

Part of [Checkout session routes](/checkout/hosted-routes).

- **Browser: `GET /v1/browser/checkout/sessions/{id}?key&client_secret`.** The session with the intent expanded **and** the intent's own `client_secret`, while `open`.
- **Browser: `GET /v1/browser/checkout/sessions/{id}/return?key&t`.** The same **without** the intent's secret: the return page's read.
- **Browser: `GET /v1/browser/checkout/origins?key`.** The merchant's allowed framing origins.

A session created with `customer=cus_…` on an intent with no customer also writes that customer onto the intent, in the same transaction ([ADR-0025](vpay:docs/adr/0025-session-customer-onto-intent.md)). A later session naming a different customer is a `400` naming `customer`. See [filtering a list by customer](/api/list-filters).

The `/v1` routes need a merchant token and an `Idempotency-Key` on POST. Every failure on the two browser session reads is one identical `404` (unknown key, wrong tenant, wrong or missing credential, past the horizon), so the answer cannot probe which part of a link is wrong.
