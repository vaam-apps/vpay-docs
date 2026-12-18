---
title: "Node.js SDK: additions since 0.6.0"
description: The customer list filter, out-of-band invoice payment, and the two methods with no route.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# Additions worth knowing

Part of [Node.js SDK](/sdks/nodejs).

- **`paymentIntents.list`, `refunds.list` and `checkout.sessions.list` take `customer`** ([filtering a list by customer](/api/list-filters)). A server older than 0.6.0 does not know the parameter and silently returns the **unfiltered** list, every customer's rows, with no error. Check the server's version before relying on it.
- **`invoices.pay` takes an optional `outOfBand` object** (`method`, `reference`, `receivedAt`) to record a payment made outside vpay ([paid out of band](/api/invoices-out-of-band)). A `success_url` or `cancel_url` beside it is refused with a `VpayInvalidParamsError` naming the field, before any request. The hosted arm of `PayInvoiceParams` is the old shape, so existing callers are unaffected.

## What it does not have

- `events.retrieve` does not exist in this SDK (a dated parity gap).
- `balance.retrieve` is refused locally with a `VpayInvalidParamsError`, before anything is signed, because no operation in the contract table serves `/v1/balance`.
