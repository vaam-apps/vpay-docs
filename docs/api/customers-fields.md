---
title: "Customers: the fields"
description: Which customer fields are required, how phone is canonicalised, and why it is not a key.
status: built
sources:
  - docs/flows/customers/api-and-code.md
skills:
  - vpay-customers
---

# The customer's fields

Part of [Customers](/api/customers).

**At least one of `name`, `email` and `phone` is required, and `phone` alone is enough.** That is a recorded maintainer decision: on a mobile-money rail the phone number _is_ the payer. An address alone is not a customer.

**`phone` is stored canonical**: `2376XXXXXXXX`, twelve digits, no `+`, whatever spelling was sent. `+237 6 00 00 02 00` and `600000200` both read back as `237600000200`.

It is canonicalised by the same function the account-holder lookup uses, so it is the value a rail is given. Neither SDK validates it locally.

**The phone number is not a key.** Two creates with the same number make two customers. There is no unique index on `phone` or `email`, which is also what stops two merchants on one deployment from discovering they share a payer.

The `Idempotency-Key` is what stops a _retry_ from creating a duplicate.

The address is on [the address and the GPS point](/api/customers-address).
