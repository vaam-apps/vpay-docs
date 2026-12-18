---
title: "Invoices: the surface"
description: Every invoice route, its methods, and its tenancy rule.
status: built
sources:
  - docs/flows/invoices.md
  - docs/api/README.md
skills:
  - vpay-invoices
  - vpay-merchant-api
---

# The surface

Part of [Invoices](/api/invoices).

<!-- prettier-ignore -->
| Route | Methods | Notes |
| --- | --- | --- |
| `/v1/invoices` | `POST`, `GET` | list takes `customer`, `status` and the standard cursor |
| `/v1/invoices/{id}` | `GET`, `POST`, `PATCH`, `DELETE` | `POST`/`PATCH` are one handler; writes are draft-only |
| `/v1/invoices/{id}/finalize` | `POST` | |
| `/v1/invoices/{id}/void` | `POST` | |
| `/v1/invoices/{id}/mark_uncollectible` | `POST` | emits no event |
| `/v1/invoices/{id}/pay` | `POST` | `success_url`, `cancel_url` (sent or configured); or `paid_out_of_band=true` with no URL |
| `/v1/invoice_items` | `POST` | no collection `GET` |
| `/v1/invoice_items/{id}` | `GET`, `POST`, `PATCH`, `DELETE` | writes need a draft parent |

Another merchant's `in_…` is the same `404` as one that never existed on every route, the transitions included, so a `409` naming a status cannot leak existence.
