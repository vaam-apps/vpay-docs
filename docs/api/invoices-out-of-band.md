---
title: "Invoices: paid out of band"
description: Recording that an open invoice was settled outside vpay (since 0.6.0).
status: built
sources:
  - docs/flows/invoices.md
  - docs/adr/0024-customer-filters-and-manual-payments.md
skills:
  - vpay-invoices
---

# Paid out of band

Part of [Invoices](/api/invoices).

Since vpay 0.6.0 a merchant can record that an **open** invoice was settled outside vpay: in cash, by cheque, by a bank transfer received directly, or otherwise ([ADR-0024](vpay:docs/adr/0024-customer-filters-and-manual-payments.md)). It is Stripe's spelling, on the same route:

```text
POST /v1/invoices/{id}/pay
paid_out_of_band=true
out_of_band[method]=cash|cheque|bank_transfer|other   optional, default other
out_of_band[reference]=…                               optional, at most 500 characters
out_of_band[received_at]=<unix seconds>                optional, default now
```

- **`paid_out_of_band=true` alone is enough**, so a client written against Stripe reaches the same state. The method is then `other`.
- The invoice moves `open → paid` with nothing remaining, one `manual_payments` record (`mp_…`) is written, `invoice.paid` is emitted in the same transaction, and the answer carries `out_of_band_payment`.
- **It needs no URLs and accepts none.** Configured `merchant_clients[].invoices` URLs are never consulted on this path, and `success_url` or `cancel_url` sent with the flag is a `400`.

The limits are on [what it does not mean](/api/invoices-out-of-band-limits).
