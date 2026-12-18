---
title: The return is not the outcome
description: return_url and cancel_url carry the same value; only transactionstatus decides.
status: unproven
sources:
  - docs/flows/adapter-orange-money.md

skills:
  - vpay-orange-money
---

# The return is not the outcome

Part of [The Orange redirect payment](/rails/orange-money-redirect).

The return is **not** the outcome. Orange's page distinguishes "paid" from "cancelled" and vpay deliberately does not: `return_url` and `cancel_url` get the same per-charge value, and the result comes only from the authenticated `transactionstatus` read. A charge with no `return_url` is refused with `ProviderError::Config` before any call; the adapter will not invent one. The core decides the value: the merchant's own `return_url` on a direct confirm, or vpay's return page when a [hosted Checkout Session](/checkout/hosted) drives the charge.
