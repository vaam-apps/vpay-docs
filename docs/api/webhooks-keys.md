---
title: "Webhooks: not the OAuth or response keys"
description: How webhook secrets differ from the OAuth signing key and the response keys.
status: built
sources:
  - docs/runbooks/rotate-signing-key.md
skills:
  - vpay-webhooks
---

# Not the OAuth signing key, and not the response keys

Part of [Endpoints and secrets](/api/webhooks-endpoints).

Webhook secrets are HMAC keys per merchant endpoint.

- The RSA key that signs merchant **access tokens**, where a deployment permits them, is separate. It is rotated by a different procedure: [rotate-signing-key.md](vpay:docs/runbooks/rotate-signing-key.md), covered on [Authentication](/api/authentication).
- So are the two Ed25519 response keys that seal every `/v1` answer ([rotation](/api/signed-rotation)).

Since <Release /> merchant webhooks signed with a shared secret are the `hmac_webhooks` method of `auth.methods`. A deployment that leaves it out refuses any webhook endpoint at boot, and there is no other delivery mode yet.
