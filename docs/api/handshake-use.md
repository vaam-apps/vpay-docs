---
title: "Token handshake: using the token"
description: How a bearer token is sent to /v1, how long it lives, and how it is refused.
status: partial
sources:
  - docs/flows/merchant-auth.md
skills:
  - vpay-merchant-api
---

# 3. Using the token

Part of [The token handshake](/api/authentication-handshake).

The call carries `Authorization: Bearer <access_token>` and **no signature**. A request that is signed and also carries `Authorization` is a `400`.

Access tokens live **900 seconds** (`vpay_api::op::ACCESS_TOKEN_TTL_SECS`, not configurable). On expiry, mint a new assertion.

The answer is plain JSON, never sealed, and a token caller gets none of the signed transport's binding to a contract.

## Refusals

A token caller's refusals are the Stripe-shaped ones:

- `missing_bearer_token` or `invalid_token` (`401`);
- a `503` when the JWKS cannot be read;
- a `403` for a genuine token naming no registered client or lacking the scope.

Idempotency keys are the merchant's, shared with its signed calls.

Scopes are on [Token handshake: scopes](/api/handshake-scopes).
