---
title: "Invoices: out of band, the limits"
description: The date, intent and parameter refusals of an out-of-band payment, and what it does not prove.
status: built
sources:
  - docs/flows/invoices.md
  - docs/adr/0024-customer-filters-and-manual-payments.md
skills:
  - vpay-invoices
---

# Paid out of band: the limits

Part of [Paid out of band](/api/invoices-out-of-band).

- `received_at` may be up to 30 seconds in the future, for clock skew, and no earlier than the second the invoice was finalized.
- A live attached intent refuses it with the same `409` as `void`; cancel the intent first. A canceled intent stays attached.
- Every refusal is a `400` naming its parameter, including an unknown `out_of_band[…]` key, which is named as `out_of_band` and never echoed.

## The merchant's statement and nothing more

No money crossed a rail vpay talks to, nothing in vpay verifies it, and nothing is posted to the [ledger](/payments/ledger).

A `reference` routinely names the payer, so a customer's erasure redacts it in every stored copy. Once a customer is erased, a new reference on their invoice is refused.

There is no way to undo an out-of-band payment, and no operator or dashboard can record one: only the merchant's `/v1` surface writes it.
