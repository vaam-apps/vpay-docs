---
title: Merchant API
description: What vpay serves on /v1 in this release, and where each rule of a call is written.
status: partial
sources:
  - docs/api/README.md
  - README.md
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Merchant API

`/v1` is the API a merchant's own backend calls. Its object model, form encoding, error envelope and idempotency semantics are Stripe's, so an existing Stripe integration reads naturally against it.

Its **authentication is not** Stripe's: there is no API key. Since <Release /> every call is a **signed message** under an Ed25519 key the merchant registered, and every answer is one signed by vpay ([Signed requests](/api/signed-requests)).

Where a deployment's `auth.methods` permits it, a bearer token from OAuth2 `client_credentials` + `private_key_jwt` is accepted beside the signature ([Authentication](/api/authentication)).

Every route is real: it answers with real rows from a real Postgres. But the rails behind the money-moving ones are mostly WireMock stubs, plus two sandbox runs. Read [Status](/api/status) and [Status](/guide/status) before you build on anything here.

Agents working on this surface should load [vpay-merchant-api](skill:vpay-merchant-api).

## Pages

- [Surfaces and credentials](/api/surfaces), [routes on /v1](/api/routes), [resource map](/api/resource-map)
- [Filtering a list by customer](/api/list-filters), [scopes](/api/scopes), [bodies and errors](/api/bodies-and-errors)
- [Status in this release](/api/status)
- [Payment methods, idempotency and refunds](/api/requests)
