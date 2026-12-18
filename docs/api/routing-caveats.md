---
title: "Routing: what to know before relying on it"
description: A provisional ranking, per-rail fields for orange_wallet, and no number check.
status: partial
sources:
  - docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-merchant-api
---

# What to know before relying on routing

Part of [Payment-method types and routing](/api/payment-method-types).

## The ranking is provisional

Its one component is a weight per rail that the operator configures (`routing.weights`, equal by default). Ties go to the lower rail code. With equal weights that sends `mtn_wallet` to `mtn_momo` and `orange_wallet` to `notchpay`: a tie-break, not a preference.

The maintainer decided on 2026-10-23 that the fee is the next component, which is not built, and that no measured quantity, such as a completion rate, moves traffic on its own ([RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)).

## `orange_wallet` needs different fields per rail

- `orange_money` is a redirect rail and needs `return_url`.
- `notchpay` is a push rail and needs `msisdn`.

A server-side confirm has to pin to know which to send. One that sends `msisdn` works only while `notchpay` ranks first.

## The payer's number is not checked

vpay does not check a payer's number against the network they chose. On Notch Pay a number from the other network is refused by the rail, and the charge fails as `invalid_payer`. That answer was seen in Notch Pay's sandbox and is proven against a stub.
