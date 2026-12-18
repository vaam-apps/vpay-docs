---
title: "Authentication: discovery and JWKS"
description: The OAuth issuer, its discovery document, its JWKS, and vpay's own signing key.
status: built
sources:
  - docs/flows/merchant-auth.md
  - docs/runbooks/rotate-signing-key.md
skills:
  - vpay-merchant-api
---

# Discovery and JWKS

Part of [Authentication](/api/authentication).

The issuer is `{deployment.public_base_url}/v1/oauth`, derived in one place, so the `iss` a token is stamped with, the `iss` the validator pins and the discovery document's `issuer` cannot drift apart. The path is not configurable.

- `GET /v1/oauth/.well-known/openid-configuration` is hand-built and advertises only what vpay serves: no `/authorize`, no `/userinfo`, no device or refresh grant, and `private_key_jwt` as the only client-auth method.
- `GET /v1/oauth/jwks.json` lists every publishable signing key (the active one plus any retired key still inside the 24-hour rotation window) with `Cache-Control: public, max-age=300`.

Both are mounted where something reads them: beside the token endpoint, where the MCP endpoint is served, and on a management pod that serves the staff sign-in, whose sessions are tokens from the same key.

## vpay's signing key

vpay's own signing key is one RSA PEM loaded at boot. Rotating it is a restart with a new Secret.

- The retired key stays publishable for 24 hours so tokens it already signed keep verifying.
- Rolling back to a retired key is refused with exit `78`.
- Nobody has rotated one on a deployment: see [the rotation runbook](vpay:docs/runbooks/rotate-signing-key.md).
