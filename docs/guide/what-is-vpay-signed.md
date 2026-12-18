---
title: Signed /v1 instead of an API key
description: Every call is a signed message; the official stripe package can still reach vpay.
status: built
sources:
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md

skills:
  - vpay
---

# Signed `/v1` instead of an API key

Part of [a Stripe-shaped API](/guide/what-is-vpay-api).

`/v1` accepts no `sk_live_` or `sk_test_` key. Since <Release /> every call is a **signed message** (COSE_Sign1, Ed25519) and every answer is one signed by vpay. A merchant is a statically registered client holding its own signing key; vpay stores only the public half, in YAML, and each merchant pins vpay's response keys ([ADR-0035](vpay:docs/adr/0035-v1-is-a-signed-message-not-a-token.md)). A deployment may also accept a bearer token from OAuth2 `client_credentials` plus `private_key_jwt`, per its `auth.methods` ([ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)). The official `stripe` package still reaches vpay: `@vaam-apps/vpay-sdk/stripe` supplies a `config.httpClient` that seals each request and opens each answer. See [Signed requests](/api/signed-requests), [Authentication](/api/authentication) and [Stripe compatibility](/api/stripe-compat).
