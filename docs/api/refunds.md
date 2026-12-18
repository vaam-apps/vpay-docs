---
title: "Refunds: a 201 is not money back"
description: What a 201 from POST /v1/refunds means, and which rails can refund.
status: unproven
sources:
  - docs/rfc/0003-refunds-destinations-and-the-first-ledger-postings.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Refunds: a `201` is not money back

Part of [Payment methods, idempotency and refunds](/api/requests).

A `201` from `POST /v1/refunds` means vpay wrote the refund as `pending`, reserved its amount against the intent, emitted `charge.refunded` in the same transaction, and instructed the rail. It does **not** mean money moved.

- **Nothing settles a `pending` refund.** The provider port has no refund status read and there is no refund poll ladder (RFC-0003 open question 8).
- `mtn_momo::refund` makes MTN's Disbursements `transfer` call. No real Disbursements credential exists in the project and that product has never been called: it is WireMock-proven only.
- `orange_money::refund` is a declared `NotImplemented` token. It fails the refund, releases its reservation and answers `501` `not_implemented`, the only route on `/v1` where a caller can receive that code.
- `notchpay::refund` is a declared `NotImplemented` token too, so a refund on a Notch Pay charge also answers `501`.
