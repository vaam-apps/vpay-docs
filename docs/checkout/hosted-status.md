---
title: Hosted checkout status in this release
description: What is built, and what no real rail or browser has shown.
status: partial
sources:
  - docs/flows/hosted-checkout/not-built-and-not-proven.md
skills:
  - vpay-checkout
---

# Hosted checkout status in this release

Part of [Hosted and embedded checkout](/checkout/hosted). Record: [hosted-checkout.md § Status](vpay:docs/flows/hosted-checkout.md#status) and [not-built-and-not-proven.md](vpay:docs/flows/hosted-checkout/not-built-and-not-proven.md). Overall: [Status](/guide/status).

- **Sessions, routes, lifecycle, confirm refusal.** <Status s="built" /> Container-backed cases in `checkout_sessions.rs` against real Postgres.
- **Hosted and embedded page, both rails.** <Status s="partial" /> Cypress `shop-hosted.cy.ts` and `shop-embedded.cy.ts` through `examples/shop`, against WireMock rails.
- **A real rail behind the page.** <Status s="not-built" /> Orange's "hosted page" is a WireMock mapping. Nothing shows Orange accepts the return URL.
- **`frame-ancestors` enforced by a browser.** <Status s="unproven" /> Cypress strips CSP, so the header is asserted as sent. Only the page's own origin check was seen refusing.
- **`checkout.session.expired` delivery.** <Status s="partial" /> Emitted and fanned out in tests. No merchant endpoint outside the repository received one.

More: [the rest](/checkout/hosted-status-more).
