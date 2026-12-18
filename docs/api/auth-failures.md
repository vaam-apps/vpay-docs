---
title: "Authentication: what can go wrong"
description: The failures of the token path and what each one looks like.
status: built
sources:
  - docs/flows/merchant-auth.md
  - docs/flows/merchant-auth/verification-and-limits.md
skills:
  - vpay-merchant-api
---

# What can go wrong

Part of [Authentication](/api/authentication).

<!-- prettier-ignore -->
| Failure | What you see |
| --- | --- |
| Wrong private key, unregistered `kid`, typo'd id | `invalid_client` from the token endpoint |
| Client disabled in `disabled_clients` | the token endpoint refuses, or `/v1` answers `401` `invalid_token` |
| `machine_tokens` not permitted | `404` from the token endpoint; a bearer on `/v1` is the coarse `401` |
| Signed and `Authorization` on one request | `400`: one caller, one credential |
| Clock skew beyond 60 s | `invalid_client`, deliberately not saying which check failed |
| Wrong `aud` (internal hostname) | `invalid_client`; set the assertion audience |
| Token minted without `audience=vpay:v1` | `200` from the token endpoint, then `401` on every `/v1` call |
| New merchant, pod not yet restarted | `invalid_client` from one replica, success from another |
