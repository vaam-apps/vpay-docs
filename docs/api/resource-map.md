---
title: "Merchant API: resource map"
description: How the /v1 resources relate, and why GET /v1/balance is not routed.
status: partial
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# Resource map

Part of [Merchant API](/api/).

![The /v1 resources: payments, billing and reads behind one verified request](/images/api-resources.svg){.diagram}

A verified request, with its scope, reaches three groups.

- **Payments:** `/v1/payment_intents`, `/v1/checkout/sessions` and `/v1/refunds`.
- **Billing:** `/v1/customers`, `/v1/invoices` and `/v1/invoice_items`.
- **Reads:** `/v1/events` and `/v1/account_holders`.

How they refer to each other:

- A session references one intent.
- A refund is against one intent.
- An invoice bills one customer.
- An invoice's lines are the lines of a draft invoice.
- Paying an invoice mints an intent.

## `GET /v1/balance` is not routed

It answers the honest `404` from the nest's fallback, to a verified caller, because there is no ledger read path. A `200` would mean somebody invented a resource. Both SDKs can call it and get that `404`.
