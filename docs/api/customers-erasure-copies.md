---
title: "Customers: every copy erasure reaches"
description: The stored copies an erasure redacts, how it reaches payments through sessions, and the one copy it cannot.
status: built
sources:
  - docs/flows/customers/privacy-and-erasure.md
  - docs/adr/0027-erasure-reaches-through-checkout-sessions.md
skills:
  - vpay-customers
---

# Every copy vpay kept

Part of [Erasure](/api/customers-erasure).

Every copy goes in the same transaction, not just the row: the stored `customer.*` event bodies, the payer's MSISDN on charges, the rails' raw decline messages (which can name the subscriber), stored idempotency response bodies, and receiver response excerpts.

Since vpay 0.6.0 that also covers the reference of an [out-of-band invoice payment](/api/invoices-out-of-band) and every copy of it, because a cheque or transfer reference routinely names the payer.

A test scans every text and JSON column in the schema before and after an erasure and finds none of the fixture's identifiers afterwards.
