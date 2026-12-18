---
title: "Authentication"
description: The two ways a merchant backend authenticates to /v1, and where each rule is written.
status: partial
sources:
  - docs/flows/merchant-auth.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-merchant-api
  - vpay-sdks
---

# Authentication

There is no API key of any shape on `/v1`. A merchant is a client registered in vpay's YAML with **public** keys only, and since <Release /> it can reach `/v1` two ways, one per request:

- **A signed message.** Each call is a COSE_Sign1 message under an Ed25519 key registered as `merchant_clients[].cose_keys`, and each answer is sealed under a vpay key the merchant pins. Both SDKs do this, and only this. It is the `keypair` method: see [Signed requests](/api/signed-requests).
- **A bearer token**, minted with OAuth2 `client_credentials` (RFC 6749 §4.4) and `private_key_jwt` client authentication (RFC 7523) against a JWK registered as `merchant_clients[].jwks`. It is the `machine_tokens` method, and [the token handshake](/api/authentication-handshake) is about it.

Which of the two a deployment accepts is its own configuration, `auth.methods` ([ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)).

This is the one place vpay deliberately stops looking like Stripe. Start with [which ways in a deployment has](/api/auth-methods).
