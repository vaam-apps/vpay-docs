---
title: "Customers: retention sweep and events"
description: The twelve-month idle sweep and the three customer events.
status: built
sources:
  - docs/flows/customers/retention-sweep.md
  - docs/flows/customers/events.md
skills:
  - vpay-customers
---

# The twelve-month retention sweep, and events

Part of [Customers](/api/customers).

`sweep_idle_customers`, a worker job of its own that runs hourly, erases every customer idle for more than 365 days. It hard-deletes or anonymises exactly as `DELETE` does, with one `customer.deleted` per erasure in the same transaction.

"Idle" is measured by `last_used_at`, which moves whenever the customer is created, updated, or named by a payment intent, a checkout session or an invoice (including at confirm). The stamp only ever moves forward, so a process with a slow clock cannot rewind it.

For a hard-deleted customer, `customer.deleted` is the **only** way a merchant can learn: a `GET` afterwards is indistinguishable from an id that never existed.

## Events

<!-- prettier-ignore -->
| Write | Event |
| --- | --- |
| `POST /v1/customers` | `customer.created` |
| `POST /v1/customers/{id}` that changes | `customer.updated` |
| `POST /v1/customers/{id}` with no body | nothing |
| `DELETE /v1/customers/{id}`, the retention sweep | `customer.deleted` |
| a second `DELETE` on an erased customer | nothing |

The update takes the row's lock before merging `metadata`, so two concurrent updates produce two events describing the two committed states, never one describing a merge that was lost. See [Webhooks](/api/webhooks).
