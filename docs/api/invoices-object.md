---
title: "Invoices: the object"
description: The twenty-one keys of an invoice.
status: built
sources:
  - docs/flows/invoices.md
skills:
  - vpay-invoices
---

# The invoice object

Part of [Invoices](/api/invoices).

The invoice has twenty-one keys:

<!-- prettier-ignore -->
| Field | Meaning |
| --- | --- |
| `id`, `object` | `in_…`, `"invoice"` |
| `customer` | the `cus_…` this bills: **required**, never `null` |
| `currency` | lower-case; every line is in it |
| `status` | `draft`, `open`, `paid`, `void` or `uncollectible` |
| `number` | `{prefix}-{000001}`, assigned at finalize, `null` while a draft |
| `amount_due` / `amount_paid` / `amount_remaining` | integer minor units |
| `amount_refunded` | how much of `amount_paid` has been given back, gross |
| `paid_out_of_band` | Stripe's key: `true` when the merchant recorded payment outside vpay |
| `out_of_band_payment` | `null`, or `{id, method, reference, received_at}` |
| `due_date` | unix seconds, **advisory**: nothing in vpay reads it |
| `description`, `metadata` | the merchant's own |
| `payment_intent` | the `pi_…` paying it, or `null` |
| `hosted_invoice_url` | a checkout session for that intent, or `null` |
| `lines` | every line, always expanded, `has_more` always `false` |
| `status_transitions` | `finalized_at`, `paid_at`, `voided_at`, `marked_uncollectible_at` |
| `created`, `livemode` | as everywhere else |

`customer` is required: an invoice is a bill to _somebody_, chased for months, and `pay` needs a payer to bind an intent to. See [paid out of band](/api/invoices-out-of-band).
