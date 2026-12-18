---
title: "Invoices"
description: vpay's invoice, a merchant's bill to one customer, and where each rule is written.
status: built
sources:
  - docs/flows/invoices.md
  - docs/api/README.md
skills:
  - vpay-invoices
  - vpay-customers
---

# Invoices

An invoice (`in_…`) is a merchant's bill to one customer. It is Stripe's `invoice` narrowed to what a Cameroon merchant needs to bill a phone: lines, a number, a state machine, a way to get paid through the checkout page vpay already has, and a way to record a payment the merchant received outside vpay.

There is **no PDF, no e-mail, no tax, no credit note, no dunning and no subscription**: see [what is not built](/api/invoices-not-built).

Agents working on invoices should load [vpay-invoices](skill:vpay-invoices).

## Pages

- [The invoice object](/api/invoices-object) and [its lines](/api/invoices-lines)
- [The state machine](/api/invoices-states) and [numbers without holes](/api/invoices-numbers)
- [Paying](/api/invoices-pay), [its rules](/api/invoices-pay-rules), [paid out of band](/api/invoices-out-of-band)
- [Refunds and events](/api/invoices-events), [the surface](/api/invoices-surface)
- [What is not built](/api/invoices-not-built), [status](/api/invoices-status)
