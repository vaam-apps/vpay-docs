---
title: "Signed requests: what a signature binds"
description: The fields a request signature and an answer signature cover.
status: built
sources:
  - docs/flows/signed-transport.md
  - docs/reference/vpay-api/envelope.md
skills:
  - vpay-merchant-api
---

# What a signature binds

Part of [Signed requests](/api/signed-requests).

A request signature covers, byte for byte:

- the **audience**: the deployment's `deployment.public_base_url`;
- the **method** and the **route template**, such as `/payment_intents/{id}/confirm`, and the **path parameters** as matched;
- the **canonical query**, with pairs sorted, so `?b=1&a=2` and `?a=2&b=1` are one request;
- the operation's **contract digest**, `SHA-256(domain || "rest" 0x00 || METHOD 0x00 || template)`, from `vpay-wire`'s table of 37 operations;
- the **payload type** and the **`Idempotency-Key`** as sent;
- the payload.

So a request cannot be re-addressed to another deployment, route, resource, query or idempotency key without the signature failing.

Both SDKs carry a vendored copy of the operation table. A workspace test fails if either copy, the digest derivation, or the way a concrete path finds its row drifts from `vpay-wire`'s.
