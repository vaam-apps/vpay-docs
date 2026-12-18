---
title: "Signed requests"
description: How a /v1 call is a COSE_Sign1 message under a merchant's Ed25519 key, and where each rule is written.
status: partial
sources:
  - docs/flows/signed-transport.md
  - docs/adr/0035-v1-is-a-signed-message-not-a-token.md
skills:
  - vpay-merchant-api
  - vpay-sdks
---

# Signed requests

Since <Release />, a `/v1` call is a **signed message**, not a request with a credential attached. The merchant's backend seals each call as a COSE_Sign1 message under an Ed25519 key it registered with vpay. vpay seals each answer under one of its own two Ed25519 response keys, which the merchant pins.

There is no API key and, on a deployment that permits only this method, no token of any kind. Both SDKs do all of it for you.

> **No `/v1` request is handled unless it is a COSE_Sign1 message signed by a key the operator registered for a merchant, addressed to this deployment, and seen for the first time. Every answer to such a request is a COSE_Sign1 message signed by this deployment, and a client that does not recognise the signing key does not read it.**

That is the whole rule on a deployment whose `auth.methods` permits `keypair` alone, which is how vaam runs vpay. A deployment that leaves `auth.methods` out permits a bearer token too: see [a token beside the signature](/api/signed-token).

Start with [one call](/api/signed-call), then [what a signature binds](/api/signed-binding) and [the keys](/api/signed-keys).
