---
title: "Customers: erasure through a checkout session"
description: How erasure reaches a payment through a checkout session, and the one copy it cannot erase.
status: built
sources:
  - docs/flows/customers/privacy-and-erasure.md
  - docs/adr/0027-erasure-reaches-through-checkout-sessions.md
skills:
  - vpay-customers
---

# Erasure through a checkout session

Part of [Every copy vpay kept](/api/customers-erasure-copies).

[ADR-0027](vpay:docs/adr/0027-erasure-reaches-through-checkout-sessions.md): Before vpay 0.6.0, a session that named a customer on an intent with none stored the customer on the session only. Erasing that customer left the payment's MSISDN and decline text behind.

New sessions now write the customer onto the intent. Erasure also follows `checkout_sessions.customer_id` to a customer-less intent, in the same transaction. It never reaches an intent that names a different customer.

One consequence is stated rather than hidden: an old intent whose sessions named two payers is redacted by either payer's erasure.

::: warning The one copy vpay cannot erase
The merchant received the payer's details in `customer.created` and every `customer.updated`, before the erasure. vpay cannot reach that copy. It tells the merchant with `customer.deleted`, carrying the `cus_…` and nothing about the person, but nothing obliges them to act on it. That is a data-processing agreement, and the decision is recorded as **not taken**.
:::
