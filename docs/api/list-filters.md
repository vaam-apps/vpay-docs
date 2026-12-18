---
title: "Merchant API: filtering a list by customer"
description: How customer=cus_ filters payment intents, checkout sessions and refunds since vpay 0.6.0.
status: built
sources:
  - docs/adr/0024-customer-filters-and-manual-payments.md
  - docs/adr/0025-session-customer-onto-intent.md
skills:
  - vpay-merchant-api
---

# Filtering a list by customer

Part of [Merchant API](/api/).

`GET /v1/payment_intents`, `GET /v1/checkout/sessions` and `GET /v1/refunds` accept `customer=cus_…` since vpay 0.6.0 ([ADR-0024](vpay:docs/adr/0024-customer-filters-and-manual-payments.md)).

The value is checked for shape only. Another merchant's customer, an unknown one and one of yours with no rows all answer the same `200` with an empty page, never a `404`. A malformed value is a `400` naming `customer`. The cursors page inside the filtered set.

## What each list compares

- **Payment intents:** their own `customer`.
- **Checkout sessions:** their **own** `customer`, the one the page renders.
- **Refunds:** their intent's `customer`, because a refund has none.

## Sessions and intents agree

A session that names a customer on an intent with none now writes that customer onto the intent in the same transaction ([ADR-0025](vpay:docs/adr/0025-session-customer-onto-intent.md)). For sessions created from vpay 0.6.0 on, the three lists agree.

Older intents were not backfilled: a payment collected through such a session is listed by the sessions filter and not by the other two.

A server older than 0.6.0 ignores `customer` and returns the whole list.
