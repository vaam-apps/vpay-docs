---
title: Decisions on vpay as an OpenID Provider
description: ADRs 0009 and 0010, partly superseded.
status: partial
sources:
  - docs/adr/0009-dashboard-oidc-provider.md
  - docs/adr/0010-merchant-auth-private-key-jwt.md
skills:
  - vpay-conventions
---

# Decisions on vpay as an OpenID Provider

Part of [Architecture decisions](/guide/decisions).

- [0009](vpay:docs/adr/0009-dashboard-oidc-provider.md) **vpay is its own OpenID Provider for `/dash/v1`.** Accepted, partly superseded, amended. Authorization code with PKCE, against `authkestra-op` handlers. Its `/v1` scope boundary is superseded by 0010, its audience half by 0017, and 0030 lets the human step federate. Since <Release /> the OP serves `/dash/v1` only where a deployment serves 0037's `human_login`.
- [0010](vpay:docs/adr/0010-merchant-auth-private-key-jwt.md) **`client_credentials` with `private_key_jwt`.** Accepted for the OP, superseded for `/v1` by 0035. Each merchant is a statically registered OAuth2 client, public JWK in YAML. No API key is accepted. The token is accepted beside a signature only where 0037's `machine_tokens` is permitted.
