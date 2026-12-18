---
title: "Routing: refunds by type and SDKs"
description: Refunding a routed charge by method type, and what the SDKs cannot send yet.
status: partial
sources:
  - docs/status/verification/2026-10-24-refund-by-method-type.md
  - docs/sdks/parity.md
skills:
  - vpay-merchant-api
---

# Refunds by type, and the SDKs

Part of [Payment-method types and routing](/api/payment-method-types).

## Refunding a routed charge

Since v0.13.0 `POST /v1/refunds` accepts `destination[<the charge's method type>][…]`, such as `destination[mtn_wallet][msisdn]`, beside `destination[<rail code>][…]`. Refunding a routed charge no longer means knowing which rail won.

The type is the one the charge records: set on every routed charge, and on a rail-code charge whose rail serves one type. Another type, a type on a charge that records none, or both keys at once is a `400` naming `destination` ([verification](vpay:docs/status/verification/2026-10-24-refund-by-method-type.md)).

## SDKs

Neither SDK can send a confirm by type or a pin yet ([SDK parity](vpay:docs/sdks/parity.md)). The checkout session's browser answer offers a type as one entry, flowing as its first-ranked rail. The checkout page's rendering of it has no frontend test.
