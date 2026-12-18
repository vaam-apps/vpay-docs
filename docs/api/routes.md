---
title: "Merchant API: routes on /v1"
description: Every route and method vpay serves on /v1 at the locked release.
status: built
sources:
  - docs/api/README.md
  - docs/flows/merchant-auth/resource-contract.md
skills:
  - vpay-merchant-api
---

# Routes on `/v1`

Part of [Merchant API](/api/).

Outside the signature, by necessity: `GET /healthz`, `GET /.well-known/vpay-auth` (which methods this deployment serves) and, where `machine_tokens` is permitted, the merchant OAuth provider: `POST /v1/oauth/token`, `GET /v1/oauth/.well-known/openid-configuration` and `GET /v1/oauth/jwks.json`.

Everything else sits behind a signature (or a bearer token, where permitted) and a [scope check](/api/scopes).

<!-- prettier-ignore -->
| Resource | Methods |
| --- | --- |
| `/v1/payment_intents` | `POST`, `GET`, `GET {id}`, `POST {id}/confirm`, `POST {id}/cancel` |
| `/v1/checkout/sessions` | `POST`, `GET`, `GET {id}`, `POST {id}/expire` |
| `/v1/customers` | `POST`, `GET`, `GET {id}`, `POST {id}`, `DELETE {id}` |
| `/v1/invoices` | `POST`, `GET` |
| `/v1/invoices/{id}` | `GET`, `POST`, `PATCH`, `DELETE` |
| `/v1/invoices/{id}/finalize` | `POST` |
| `/v1/invoices/{id}/void` | `POST` |
| `/v1/invoices/{id}/mark_uncollectible` | `POST` |
| `/v1/invoices/{id}/pay` | `POST` |
| `/v1/invoice_items` | `POST` |
| `/v1/invoice_items/{id}` | `GET`, `POST`, `PATCH`, `DELETE` |
| `/v1/events` | `GET`, `GET {id}` |
| `/v1/refunds` | `POST`, `GET` |
| `/v1/refunds/{id}` | `GET`, `POST` |
| `/v1/refunds/{id}/cancel` | `POST` |
| `/v1/account_holders` | `GET` |
