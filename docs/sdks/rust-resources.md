---
title: "Rust SDK: resources and source-breaking changes"
description: The client's resources, the two methods with no route, and two source-breaking changes since 0.6.0.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# Resources, and source-breaking changes

Part of [Rust SDK](/sdks/rust).

The client exposes `payment_intents()`, `checkout().sessions()`, `customers()`, `invoices()`, `invoice_items()`, `refunds()`, `events()`, `balance()` and `account_holders()`.

As in Node, there is no `events().retrieve()`, and `balance().retrieve()` is refused by the client itself: `GET /v1/balance` is mounted nowhere, so there is no operation to sign for it.

## Two source-breaking changes since vpay 0.6.0

Both bite only code that builds a params struct with a literal naming every field and no `..Default::default()`. `Default::default()`, field assignment and the constructors are unaffected, and the bytes on the wire did not change for an existing call.

- **`ListPaymentIntentsParams`, `ListCheckoutSessionsParams` and `ListRefundsParams` gained `customer: Option<String>`**, the [customer filter](/api/list-filters). Add `customer: None`. A server older than 0.6.0 ignores the filter and returns the unfiltered list.
- **`PayInvoiceParams` gained `out_of_band: Option<OutOfBandParams>`**, to record a payment made outside vpay ([paid out of band](/api/invoices-out-of-band)). The invoice model gained `paid_out_of_band` and `out_of_band_payment`.
