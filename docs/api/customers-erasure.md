---
title: "Customers: erasure in two shapes"
description: What DELETE does when a customer is, or is not, referenced.
status: built
sources:
  - docs/flows/customers/privacy-and-erasure.md
skills:
  - vpay-customers
---

# Erasure: `DELETE` in one of two shapes

Part of [Customers](/api/customers).

`DELETE /v1/customers/{id}` never answers `409`. What it does depends on whether anything references the customer, and the database decides inside the transaction.

![DELETE on a customer: hard delete if unreferenced, anonymise in place if referenced, both emit customer.deleted and redact every stored copy](/images/api-customer-erasure.svg){.diagram}

**Why not a soft delete?** A row flagged "this person asked to be forgotten" is still the record of that person. An anonymised row holds nothing of theirs, and a database CHECK refuses any row marked anonymised whose identifier columns are not all in their erased state.

**Why keep the row at all?** A payment is never detached from the payer it was taken from, because that record is what a dispute is settled with. So the row stays and the _payer_ goes.

The asymmetry (a `404` in one case, a `200` with `deleted: true` in the other) is Stripe's too.

What is erased: [every copy vpay kept](/api/customers-erasure-copies).
