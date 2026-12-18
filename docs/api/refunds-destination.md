---
title: "Refunds: the destination and cancelling"
description: The destination key a refund needs on MTN and Orange, and why cancel refuses.
status: unproven
sources:
  - docs/rfc/0003-refunds-destinations-and-the-first-ledger-postings.md
skills:
  - vpay-merchant-api
---

# Refunds: the destination and cancelling

Part of [Refunds](/api/refunds).

## The destination

`destination[<rail code>][msisdn]` is required on MTN and Orange: a refund there is an outbound transfer and needs a payee.

The key is the charge's **rail** code, such as `destination[mtn_momo][msisdn]`. Since v0.13.0 it can instead be the payment-method type the charge records, such as `destination[mtn_wallet][msisdn]`. Never another type, and never both.

Notch Pay refunds to the instrument that paid, so a `destination` sent for it is a `400` naming `destination`, before the token is reached.

## Cancelling

`POST /v1/refunds/{id}/cancel` in practice refuses every refund the create route produces, because the rail has already been handed the transfer by the time you hold the `re_…`.
