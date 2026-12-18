---
title: What can go wrong with hosted checkout
description: Symptoms and causes.
status: built
sources:
  - docs/runbooks/checkout.md
skills:
  - vpay-checkout
---

# What can go wrong with hosted checkout

Part of [Hosted and embedded checkout](/checkout/hosted).

- **Create answers `checkout_not_configured`.** No `checkout.public_base_url`. It is a `500`, not `503`, a recorded maintainer decision.
- **Create is a `400` naming `payment_intent`.** The intent is not `requires_payment_method`, has a charge, or already has an open session.
- **The payer's page says "invalid link".** The URL lost its fragment: copied through a redirect, a logger or a query-only link.
- **The embedded iframe is an empty box.** The page never painted, so no `vpay:resize` arrived. Check the browser console.
- **"This page will not load here".** The framing origin is not in that merchant's `checkout_origins`.
- **The order never turns paid though vpay says succeeded.** The merchant's webhook endpoint: verify the **raw** bytes and the secret.
