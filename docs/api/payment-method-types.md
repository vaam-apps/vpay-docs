---
title: "Payment-method types and routing"
description: The two kinds of payment_method_types[] value, and a routed confirm.
status: partial
sources:
  - docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md
skills:
  - vpay-merchant-api
---

# Payment-method types and routing

Part of [Payment methods, idempotency and refunds](/api/requests).

Since v0.12.0, `payment_method_types[]` takes two kinds of value, and one intent may mix them ([ADR-0029](vpay:docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md) D6).

- **A rail code** (`mtn_momo`, `orange_money` or `notchpay`) means that rail, pinned, exactly as before.
- **A payment-method type** (`mtn_wallet` or `orange_wallet`) means the payer's wallet network and leaves the rail to vpay.

A create accepts a type only when an enabled rail serves it in the intent's currency, else a `400` naming `payment_method_types`. `card` and `bank_transfer` are reserved and refused.

## A routed confirm

A confirm whose `payment_method_data[type]` is a type is **routed**. vpay ranks every enabled rail that serves the type and settles the currency, and charges the first.

The payer's fields sit under the type: `payment_method_data[mtn_wallet][msisdn]`.

`payment_method_options[<type>][rail]` pins one rail. A pin that cannot take the payment is a `400` naming that parameter, never a fallback to another rail.

A decline is not retried on the next rail: one charge per intent still holds.

Routing is proven against WireMock and a real Postgres; no confirm by type has reached a real rail.
