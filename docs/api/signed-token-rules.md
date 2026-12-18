---
title: "Signed requests: rules for a token caller"
description: One credential per call, the 401 for a failed signature, and what a token caller does not get.
status: partial
sources:
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-merchant-api
---

# Rules for a token caller

Part of [A token beside the signature](/api/signed-token).

- **One caller, one credential.** A request that is signed and also carries an `Authorization` header is a `400`, sealed, on every deployment, `[keypair]` included. Before this release a signed request's header was ignored; strip it before upgrading. The vpay SDKs never set one.
- **A signed request that fails to verify is the `401`**, never downgraded to the token path, whatever else it carries.
- **A token caller is not protected the way a sealed one is.** Its answers are plain JSON, never sealed, even when it asks for a sealed one, and its requests are bound to no contract.
- It shares the merchant's idempotency keys with signed calls, so a retry that switches credential deduplicates.
- `disable_client` reaches both: a signer's key resolves to nothing, and a token's `client_id` is checked against `disabled_clients` on its next request.
- `GET /.well-known/vpay-auth` answers `{"methods": [...]}` without a credential: the methods this deployment permits and serves.
