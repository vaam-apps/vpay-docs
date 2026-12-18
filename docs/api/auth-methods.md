---
title: "Authentication: which ways in a deployment has"
description: auth.methods, its default, and what /v1 and the token endpoint accept for each setting.
status: built
sources:
  - docs/flows/merchant-auth.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-merchant-api
---

# Which ways in a deployment has

Part of [Authentication](/api/authentication).

`auth.methods` lists `keypair`, `machine_tokens`, `hmac_webhooks` and `human_login`. **An absent key means all four**, which is what `config/application.yml` ships with: `/v1` then takes a signed request or a bearer token, and `/v1/oauth/token` is mounted.

vaam runs with `[keypair]` (plus `hmac_webhooks` until sealed webhooks exist). On vaam's deployment no token opens `/v1` and the token endpoint is an honest `404`.

<!-- prettier-ignore -->
| `keypair` | `machine_tokens` | What `/v1` accepts | `/v1/oauth/token` |
| --- | --- | --- | --- |
| yes | no | signed messages only; anything else is the coarse `401` | `404` |
| yes | yes (default) | a signed message, or a bearer token, one per request | mounted |
| no | yes | bearer tokens only; a signed body is a `415` | mounted |

`GET /.well-known/vpay-auth` answers `{"methods": [...]}` without a credential: what this deployment permits and serves.
