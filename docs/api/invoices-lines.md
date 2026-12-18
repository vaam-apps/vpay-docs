---
title: "Invoices: lines"
description: A line item's seven fields, and why the route and the object are named differently.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# Lines

Part of [Invoices](/api/invoices).

**A line** (`ii_…`) is `id`, `description`, `quantity`, `unit_amount`, `amount`, `currency`, `livemode`, and nothing else.

`amount` is never a parameter: it is `quantity * unit_amount`, and the database checks it.

## Route and object names

The route is `/v1/invoice_items` and the object is `line_item`, on purpose.

Stripe has two objects: a pending `invoiceitem` and an attached `line_item`. vpay writes lines straight onto a named draft, so it keeps Stripe's route spelling for existing clients and Stripe's `lines` spelling for handlers that switch on it.

Only a draft can have lines added. There is no collection `GET` on `/v1/invoice_items`: read an invoice's lines from the invoice.
