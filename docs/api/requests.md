---
title: Payment methods, idempotency and refunds
description: Where the merchant API's payment-method routing, Idempotency-Key and refund rules are written.
status: partial
sources:
  - docs/api/README.md
  - examples/merchant-curl/README.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Payment methods, idempotency and refunds

Part of [Merchant API](/api/).

Three rules of a `/v1` call, each on its own pages.

## Payment-method types and routing

- [Payment-method types](/api/payment-method-types): rail codes against method types, and a routed confirm.
- [What to know before relying on routing](/api/routing-caveats)
- [Routing outcome and refunds by type](/api/routing-outcome)

## Idempotency-Key

- [The key on every POST](/api/idempotency)
- [A confirm that timed out](/api/idempotency-retry)
- [Declines and reconciliation](/api/idempotency-declines)

## Refunds

- [A 201 is not money back](/api/refunds)
