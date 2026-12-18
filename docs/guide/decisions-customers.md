---
title: Decisions on customers and invoices
description: ADRs 0024, 0025 and 0027, all Accepted.
status: built
sources:
  - docs/adr/0024-customer-filters-and-manual-payments.md
  - docs/adr/0025-session-customer-onto-intent.md
  - docs/adr/0027-erasure-reaches-through-checkout-sessions.md
skills:
  - vpay-conventions
---

# Decisions on customers and invoices

Part of [Architecture decisions](/guide/decisions).

- [0024](vpay:docs/adr/0024-customer-filters-and-manual-payments.md) **Customer filters and manual invoice payments.** `customer` filters `GET /v1/payment_intents`, `/v1/checkout/sessions` and `/v1/refunds`. `POST /v1/invoices/{id}/pay` accepts `paid_out_of_band=true` to record a payment made outside vpay as a compare-and-swap from `open` to `paid`.
- [0025](vpay:docs/adr/0025-session-customer-onto-intent.md) **A session's customer goes onto a customer-less intent.** One transaction writes it with a compare-and-swap. A different customer is still refused.
- [0027](vpay:docs/adr/0027-erasure-reaches-through-checkout-sessions.md) **Erasure reaches through sessions.** Erasing a customer also reaches a customer-less intent that a session naming them points at, in the same transaction, locking the customer, then the intent.
