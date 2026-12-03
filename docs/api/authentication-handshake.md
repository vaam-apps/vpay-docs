---
title: The token handshake
description: "The token handshake: where the deployment permits it, a merchant backend gets a bearer token from OAuth2 client_credentials and a private_key_jwt assertion."
status: partial
sources:
  - docs/flows/merchant-auth.md
  - docs/flows/merchant-auth/verification-and-limits.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
  - docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
  - examples/merchant-curl/README.md
  - docs/runbooks/rotate-signing-key.md
skills:
  - vpay-merchant-api
  - vpay-sdks
---

# The token handshake

Part of [Authentication](/api/authentication).

## The token handshake

Everything from here on applies only where `machine_tokens` is permitted, and
only to a merchant registered with a `jwks`. **Neither vpay SDK speaks it**:
their assertion minting, token cache and re-authentication were deleted when
`/v1` became signed, and a token mode for them is planned (VPA-6), not built. A
token caller today is a plain HTTP client of your own.

```mermaid
sequenceDiagram
  autonumber
  participant M as Merchant backend
  participant OP as vpay OAuth provider
  participant V as vpay /v1
  Note over M: holds its private key
  M->>M: mint RS256 assertion (iss = sub = client_id, aud = token endpoint, fresh jti, exp within 300 s)
  M->>OP: POST /v1/oauth/token (form: client_credentials, client_assertion, audience=vpay:v1)
  OP->>OP: refuse a client listed in disabled_clients
  OP->>OP: verify the signature against the registered public JWK
  OP->>OP: spend the jti exactly once
  OP-->>M: 200 access_token, token_type Bearer, expires_in
  M->>V: GET /v1/payment_intents (Authorization: Bearer token)
  V->>V: no signature: check aud = vpay:v1, the kill switch and the scope
  V-->>M: 200 list, plain JSON (never sealed)
  Note over M,V: on expiry or a 401, mint a new assertion. There is no refresh token.
```

### 1. The client assertion

| Claim / header | Value                                                                                         |
| -------------- | --------------------------------------------------------------------------------------------- |
| `alg`          | `RS256` — the permitted algorithm comes from the registered key, never from the header        |
| `kid`          | optional with one registered key; **required** and exact when the merchant registered several |
| `iss`, `sub`   | both the `client_id`                                                                          |
| `aud`          | the OP's token endpoint URL or its issuer, as a single string                                 |
| `jti`          | a fresh UUIDv4 per assertion, spent exactly once server-side                                  |
| `exp`          | `now + lifetime`, lifetime 1–300 s                                                            |

The OP allows 60 seconds of clock leeway, which vpay cannot configure: it is a
constant inside `authkestra-op`, and it did not move when v0.14.2 upgraded that
crate from 0.7.1 to 0.13.1. Spent `jti`s do not pile up: the worker's hourly
`sweep_expired` job deletes the expired ones. Since vpay 0.6.0 it keeps each
spent `jti` for **five minutes past its `exp`**, measured on the database's
clock ([ADR-0028](vpay:docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md)).
Before that, a sweep landing inside the leeway could delete a spent `jti` while
its assertion still verified, and a captured assertion could then be replayed
once for a second access token. A test now runs the real sweep between the first
use and a replay, and another fails CI if a dependency bump widens the leeway
past the five minutes. What nothing checks is a database clock running more than
about four minutes ahead of an API replica's.

::: warning `aud` is what vpay calls itself, not the URL you POST to
The OP compares `aud` against exactly two strings, both derived from
`deployment.public_base_url`: `{public_base_url}/v1/oauth/token` and the issuer
`{public_base_url}/v1/oauth`. If your server reaches vpay by an internal name —
a compose service, a private DNS name, a mesh address — the assertion's `aud`
must still be the public name. Left wrong, every token request is
`invalid_client` while the signature, key and lifetime are all correct, and
nothing on the wire says audience.
:::

### 2. The token request

`POST /v1/oauth/token`, form-encoded:

| Field                   | Value                                                    |
| ----------------------- | -------------------------------------------------------- |
| `grant_type`            | `client_credentials`                                     |
| `client_id`             | your `client_id` (always sent, so a log line names you)  |
| `client_assertion_type` | `urn:ietf:params:oauth:client-assertion-type:jwt-bearer` |
| `client_assertion`      | the JWT from step 1                                      |
| `audience`              | `vpay:v1`                                                |
| `scope`                 | only if you want less than your registration grants      |

`audience=vpay:v1` is load-bearing. Without it the OP mints a token addressed to
your `client_id`, and every `/v1` route refuses it with a `401`. The same
endpoint mints a token for the [MCP endpoint](/api/mcp) when the audience is
that endpoint's URL and the registration lists it.

The raw two-step looks like this. The first step is pseudocode:
`build_signed_jwt` is not a real tool, and since the SDKs stopped minting
assertions, nothing in vpay builds one for you. `examples/merchant-curl` no
longer shows this; it now walks the signed transport with the Node SDK's
`vpay-call` script.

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

Errors follow RFC 6749's JSON
(`{ "error": "invalid_client", "error_description": "…" }`): `invalid_client` is
`401`, every other token error `400`.

### 3. Using the token

The call carries `Authorization: Bearer <access_token>` and **no signature**:
a request that is signed and also carries `Authorization` is a `400`. Access
tokens live **900 seconds** (`vpay_api::op::ACCESS_TOKEN_TTL_SECS`, not
configurable); on expiry, mint a new assertion. The answer is plain JSON, never
sealed, and a token caller gets none of the signed transport's binding to a
contract. A token caller's refusals are the Stripe-shaped ones:
`missing_bearer_token` or `invalid_token` (`401`), a `503` when the JWKS cannot
be read, and a `403` for a genuine token naming no registered client or lacking
the scope. Idempotency keys are the merchant's, shared with its signed calls.

### Scopes

Two strings: `payments:write` for any method that is not a read, and
`payments:read` or `payments:write` for `GET`/`HEAD` (write implies read; an
unknown verb requires write). A token request that names no `scope` is granted
exactly the client's registered `scopes:`. A narrower request keeps its
narrower scope; anything outside the registration is `invalid_scope`. A token
carrying neither scope is `403 forbidden` on every call. A token is also held to
the registration's **current** YAML `scopes`, as a signer is: a scope removed
from the YAML and applied by a restart stops working for tokens minted before
it. A signed call's scopes are its registration's.
