---
title: "The token handshake"
description: Where the deployment permits it, a merchant backend gets a bearer token from OAuth2 client_credentials and a private_key_jwt assertion.
status: partial
sources:
  - docs/flows/merchant-auth.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
skills:
  - vpay-merchant-api
  - vpay-sdks
---

# The token handshake

Part of [Authentication](/api/authentication).

Everything here applies only where `machine_tokens` is permitted, and only to a merchant registered with a `jwks`.

**Neither vpay SDK speaks it.** Their assertion minting, token cache and re-authentication were deleted when `/v1` became signed, and a token mode for them is planned (VPA-6), not built. A token caller today is a plain HTTP client of your own.

![The token handshake: assertion, token request, bearer call, new assertion on expiry](/images/api-token-handshake.svg){.diagram}

There are three steps, each on its own page:

1. [The client assertion](/api/handshake-assertion)
2. [The token request](/api/handshake-request)
3. [Using the token](/api/handshake-use), and its [scopes](/api/handshake-scopes)

On expiry or a `401`, mint a new assertion. There is no refresh token.
