---
title: "Runbooks: checkout"
description: Integrating vpay's own payment page, hosted or embedded.
status: partial
sources:
  - docs/runbooks/checkout.md
skills:
  - vpay-ops
---

# Checkout {#checkout}

Part of [Runbooks: running it yourself](/operate/runbooks-self-hosted). **When:** integrating vpay's own payment page, hosted or embedded, using `examples/shop` as the worked example.

- Hosted: create an intent, then a Checkout Session, redirect to `session.url`. Embedded: frame vpay's page from an origin listed in `checkout_origins`.
- **Mark an order paid from the signed webhook only**, never from the return page.
- An unregistered origin is refused; the runbook shows how to see it.

_Evidence:_ its buying flow is driven end to end in a real browser by Cypress against the demo stack; its `docker compose` and `psql` checks are not. [docs/runbooks/checkout.md](vpay:docs/runbooks/checkout.md) · background: [Hosted checkout](/checkout/hosted)
