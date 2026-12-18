---
title: "Customers: the routes"
description: The five customer routes, the three-state update, and tenancy.
status: built
sources:
  - docs/flows/customers/api-and-code.md
skills:
  - vpay-customers
  - vpay-merchant-api
---

# The routes

Part of [Customers](/api/customers).

<!-- prettier-ignore -->
| Method | Path | Notes |
| --- | --- | --- |
| `POST` | `/v1/customers` | `name`, `email`, `phone`, `address[…]`, `metadata[…]` |
| `GET` | `/v1/customers/{id}` | answers an erased customer too, with `deleted: true` |
| `POST` | `/v1/customers/{id}` | the update; `409` on an erased customer |
| `GET` | `/v1/customers` | `limit`, `starting_after`, `ending_before`; erased customers included |
| `DELETE` | `/v1/customers/{id}` | always `{"id", "object": "customer", "deleted": true}`, or the uniform `404` |

An update has **three states per field**: absent leaves it alone, a value sets it, and an empty string clears it (`name=`). Clearing the last identifier is a `400`.

`metadata` is merged key-wise, and a key sent empty is removed. A bodiless update is Stripe's no-op and writes nothing.
