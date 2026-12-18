---
title: "Token handshake: the client assertion"
description: The claims and header of the RS256 client assertion, and the 60-second leeway.
status: partial
sources:
  - docs/flows/merchant-auth.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
skills:
  - vpay-merchant-api
---

# 1. The client assertion

Part of [The token handshake](/api/authentication-handshake).

<!-- prettier-ignore -->
| Claim / header | Value |
| --- | --- |
| `alg` | `RS256`: the permitted algorithm comes from the registered key, never from the header |
| `kid` | optional with one registered key; **required** and exact when the merchant registered several |
| `iss`, `sub` | both the `client_id` |
| `aud` | the OP's token endpoint URL or its issuer, as a single string |
| `jti` | a fresh UUIDv4 per assertion, spent exactly once server-side |
| `exp` | `now + lifetime`, lifetime 1–300 s |

The OP allows 60 seconds of clock leeway, which vpay cannot configure. It is a constant inside `authkestra-op`, and it did not move when v0.14.2 upgraded that crate from 0.7.1 to 0.13.1.

The `aud` is a common trap: see [the audience](/api/handshake-audience).

How a spent `jti` is kept: [the jti sweep](/api/handshake-jti).
