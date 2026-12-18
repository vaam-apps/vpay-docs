---
title: "Customers: tenancy"
description: Merchant scoping of customers, and why there is no email filter.
status: built
sources:
  - docs/flows/customers/api-and-code.md
skills:
  - vpay-customers
  - vpay-merchant-api
---

# Tenancy

Part of [The routes](/api/customers-routes).

Every query is merchant-scoped in SQL. Another merchant's `cus_…` is the same `404` as one that never existed, byte for byte. Naming one as `customer` on a payment intent or checkout session is the same `400` a nonexistent one gets.

There is **no `email` filter** on the list, deliberately: a filter on a payer identifier turns the list into a lookup.

The other direction is allowed: `customer=cus_…` filters other lists ([filtering a list by customer](/api/list-filters)). That is a filter by the merchant's own id, not a lookup by a payer identifier.
