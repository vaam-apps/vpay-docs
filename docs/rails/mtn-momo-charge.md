---
title: The MTN push charge
description: Token, requesttopay, a payer PIN, and a status query that settles.
status: partial
sources:
  - docs/flows/adapter-mtn-momo.md
skills:
  - vpay-mtn-momo
---

# The MTN push charge

Part of [MTN MoMo](/rails/mtn-momo).

![The MTN push charge, with the optional callback](/images/rails-mtn-momo-charge.svg){.diagram}

1. The merchant sends `POST /v1/payment_intents/{id}/confirm` for `mtn_momo` with the payer's MSISDN.
2. The adapter mints a token: `POST /collection/token/`, Basic auth, JSON grant. MTN answers `access_token`, `expires_in 3600`.
3. It sends `POST /collection/v1_0/requesttopay` with `X-Reference-Id` and `X-Callback-Url`. MTN answers `202`, empty body.
4. The API answers `200`, intent `processing`, `next_action` null.
5. MTN prompts the payer, who enters a PIN.
6. Optionally MTN calls back ([a hint only](/rails/mtn-momo-callback)).
7. The worker queries `GET /collection/v1_0/requesttopay/{ref}`: `PENDING`, `SUCCESSFUL` or `FAILED`. It settles the charge and intent and emits `payment_intent.succeeded`.

The collection request, as vpay's flow doc records it:

```http
POST /collection/v1_0/requesttopay
Authorization: Bearer <token>
Ocp-Apim-Subscription-Key: <collections key>
X-Target-Environment: sandbox | mtncameroon
X-Reference-Id: <the charge's provider_reference_id>
X-Callback-Url: https://<registered host>/provider/mtn_momo/callback

{ "amount": "5000", "currency": "XAF", "externalId": "<charge id>",
  "payer": { "partyIdType": "MSISDN", "partyId": "23767XXXXXXX" },
  "payerMessage": "…", "payeeNote": "…" }
```

`X-Callback-Url` is per request, and its host must match the `providerCallbackHost` registered for the API user, else MTN answers `INVALID_CALLBACK_URL_HOST`.
