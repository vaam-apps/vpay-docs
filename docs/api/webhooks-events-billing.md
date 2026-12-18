---
title: "Webhooks: billing events"
description: The customer and invoice event types, and what writes each.
status: built
sources:
  - docs/flows/webhooks.md
  - docs/flows/webhooks/status-writers.md
skills:
  - vpay-webhooks
---

# Customer and invoice events

Part of [The event types](/api/webhooks-events).

<!-- prettier-ignore -->
| Type | Written by |
| --- | --- |
| `customer.created` | `POST /v1/customers` |
| `customer.updated` | `POST /v1/customers/{id}` when something changed |
| `customer.deleted` | `DELETE /v1/customers/{id}` and the twelve-month retention sweep |
| `invoice.created` | `POST /v1/invoices` |
| `invoice.finalized` | `POST /v1/invoices/{id}/finalize` |
| `invoice.paid` | the settlement transaction, or an [out-of-band payment](/api/invoices-out-of-band) |
| `invoice.voided` | `POST /v1/invoices/{id}/void` |

`invoice.marked_uncollectible`, `invoice.payment_failed` and `checkout.session.completed` are deliberately absent, because nothing writes them.
