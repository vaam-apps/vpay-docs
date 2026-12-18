---
title: "MTN refunds via Disbursements"
description: The transfer call is written and WireMock-proven, and has never been made.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md
  - docs/status/verification/2026-10-23-method-type-routing.md
skills:
  - vpay-mtn-momo
---

# Refunds via Disbursements

Part of [MTN MoMo](/rails/mtn-momo). An MTN refund is a Disbursements `transfer` to the payee the merchant names in `destination[mtn_momo][msisdn]` or, since v0.13.0, under the type the charge records, `destination[mtn_wallet][msisdn]`. Send the type for a charge routed here as `mtn_wallet` without reading where it went. Since v0.14.0 the intent says where: `payment_method_details.rail` is `mtn_momo`, so the rail code works too ([merchant API](/api/payment-method-types)).

```http
POST /disbursement/v1_0/transfer
Authorization: Bearer <disbursement-scoped token>
Ocp-Apim-Subscription-Key: <disbursements key>
X-Target-Environment: sandbox | mtncameroon
X-Reference-Id: <the refund's provider_reference_id>

{ "amount": "5000", "currency": "XAF", "externalId": "<the same reference>",
  "payee": { "partyIdType": "MSISDN", "partyId": "237600000200" },
  "payerMessage": "…", "payeeNote": "…" }
```

A `202` maps to `Refunded` with `fee: None`: **accepted, not settled**. A `409 RESOURCE_ALREADY_EXIST` answers the same, which makes a crash-retry safe rather than a second payout. `401` or `403` is `provider_account_blocked` on our Disbursements credentials.

More: [never called](/rails/mtn-momo-refunds-never-called).
More: [what a first call would confirm](/rails/mtn-momo-refunds-unconfirmed).
