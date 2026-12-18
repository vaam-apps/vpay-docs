---
title: "Invoices: refunds and events"
description: Why amount_refunded is 0 everywhere, and the four invoice events.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# Refunds against a paid invoice, and events

Part of [Invoices](/api/invoices).

Refunds are decided, and not reachable. A refund leaves the invoice `paid` and adds to `amount_refunded` (gross, beside the arithmetic, never more than `amount_paid`), in the refund's own settlement transaction, with no second `invoice.paid`.

But nothing in vpay settles a `pending` refund and no rail has ever returned money, so **`amount_refunded` is `0` on every invoice in every deployment**.

## Events

<!-- prettier-ignore -->
| Type | Written by |
| --- | --- |
| `invoice.created` | `POST /v1/invoices` |
| `invoice.finalized` | `POST /v1/invoices/{id}/finalize` |
| `invoice.paid` | the settlement transaction, or `pay` with `paid_out_of_band=true` |
| `invoice.voided` | `POST /v1/invoices/{id}/void` |

A refused transition writes none.

Webhook bodies carry `lines.data` **empty**, because rendering lines inside the transaction would mean a second query while holding the number lock. Read `GET /v1/invoices/{id}` for them.

The two writers of `invoice.paid` are told apart by the body: `paid_out_of_band` and `out_of_band_payment` are filled in on the out-of-band one.

There is no `invoice.marked_uncollectible` and no `invoice.payment_failed`. Find write-offs with `GET /v1/invoices?status=uncollectible`.
