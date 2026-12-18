---
title: "Signed requests: a token beside the signature"
description: How auth.methods lets a bearer token in beside the signature, and what changes for a caller.
status: partial
sources:
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
  - docs/status/verification/2026-10-27-vpa1-auth-methods.md
skills:
  - vpay-merchant-api
---

# A token beside the signature

Part of [Signed requests](/api/signed-requests).

[ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md) made the ways into a deployment its own configuration, because vpay serves more than vaam. `auth.methods` lists `keypair`, `machine_tokens`, `hmac_webhooks` and `human_login`, and **an absent key means all four**.

The `/v1` envelope's mode follows the first two:

<!-- prettier-ignore -->
| `keypair` | `machine_tokens` | Envelope mode | An unsigned request |
| --- | --- | --- | --- |
| yes | no | `Required` | the coarse `401` |
| yes | yes | `Optional` | validated as a bearer token |
| no | yes | `Off` | validated as a bearer token; a COSE body is a `415` |

At least one way in must remain: with `keypair` off, `machine_tokens` must be on, or boot refuses the file. The token itself is the `client_credentials` handshake on [Authentication](/api/authentication).

**The SDKs only seal.** Neither has a token mode; that is VPA-6 in vpay's plans. A token caller today is a plain HTTP client.

What changes for a caller is on [one caller, one credential](/api/signed-token-rules).
