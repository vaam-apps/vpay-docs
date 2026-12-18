---
title: "Customers"
description: The Customer object, a merchant's record of a payer, and where each rule is written.
status: built
sources:
  - docs/flows/customers.md
  - docs/flows/customers/api-and-code.md
skills:
  - vpay-customers
  - vpay-merchant-api
---

# Customers

A customer (`cus_…`, on `/v1/customers`) is the record of a payer a merchant expects to see again. The merchant stores its id against their own user and sends it back on later payment intents, checkout sessions and invoices.

It is also the only object in vpay whose entire content is **another person's personal data**. Most of what matters about it is not its shape but the rules around keeping and forgetting it.

Agents working on this resource should load [vpay-customers](skill:vpay-customers).

## The object

```json
{
  "id": "cus_…",
  "object": "customer",
  "name": null,
  "email": null,
  "phone": "237600000200",
  "address": null,
  "metadata": { "order_id": "1234" },
  "created": 1753401600,
  "livemode": false
}
```

Nine keys, plus a tenth, `deleted: true`, only on an erased customer. On a live one the key is **absent**, not `false`.

`last_used_at` (the retention clock) exists in the table and is deliberately not on the wire.

The rules of each field are on [the customer's fields](/api/customers-fields).
