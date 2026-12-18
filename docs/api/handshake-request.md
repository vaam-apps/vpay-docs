---
title: "Token handshake: the token request"
description: The POST /v1/oauth/token form, the audience that matters, and its errors.
status: partial
sources:
  - docs/flows/merchant-auth.md
skills:
  - vpay-merchant-api
---

# 2. The token request

Part of [The token handshake](/api/authentication-handshake).

`POST /v1/oauth/token`, form-encoded:

<!-- prettier-ignore -->
| Field | Value |
| --- | --- |
| `grant_type` | `client_credentials` |
| `client_id` | your `client_id` (always sent, so a log line names you) |
| `client_assertion_type` | `urn:ietf:params:oauth:client-assertion-type:jwt-bearer` |
| `client_assertion` | the JWT from step 1 |
| `audience` | `vpay:v1` |
| `scope` | only if you want less than your registration grants |

`audience=vpay:v1` is load-bearing. Without it the OP mints a token addressed to your `client_id`, and every `/v1` route refuses it with a `401`.

The same endpoint mints a token for the [MCP endpoint](/api/mcp) when the audience is that endpoint's URL and the registration lists it.

Errors follow RFC 6749's JSON (`{ "error": "invalid_client", "error_description": "…" }`): `invalid_client` is `401`, every other token error `400`.

## The raw two steps

The first step is pseudocode: `build_signed_jwt` is not a real tool, and nothing in vpay builds an assertion for you since the SDKs stopped. `examples/merchant-curl` no longer shows this; it walks the signed transport with the Node SDK's `vpay-call` script.

```bash
# 1. Build a client assertion (RFC 7523).
ASSERTION=$(build_signed_jwt \
  --iss merchant_a --sub merchant_a --aud https://api.vpay.example/v1/oauth/token \
  --exp "+300s" --jti "$(uuidgen)" \
  --key merchant-a-private-key.pem --alg RS256)

# 2. Exchange the assertion for an access token.
curl -X POST https://api.vpay.example/v1/oauth/token \
  -d grant_type=client_credentials \
  -d client_id=merchant_a \
  -d client_assertion_type=urn:ietf:params:oauth:client-assertion-type:jwt-bearer \
  -d client_assertion="$ASSERTION" \
  -d audience=vpay:v1
# → { "access_token": "…", "token_type": "Bearer", "expires_in": 900 }
```
