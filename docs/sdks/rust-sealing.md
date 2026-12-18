---
title: "Rust SDK: what it does for you"
description: How the crate seals a request, opens an answer, and never retries.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# What the SDK does for you

Part of [Rust SDK](/sdks/rust).

It seals every request and opens every answer ([Signed requests](/api/signed-requests)). There are no access tokens.

1. **Seal.** cratestack's `ClientEnvelope` builds a COSE_Sign1 message whose payload is the form body. Its signature binds the audience, the method, the route template and its parameters, the canonical query, the operation's digest from the vendored contract table (`src/contracts.rs`), the payload type and the `Idempotency-Key`, with a fresh `cti`.
2. **Open.** The answer is verified under the pinned server keys `{current, next}` and against this request and status before any JSON is decoded.
3. **Never retry.** vpay spends a message's `cti` when it opens it, and the coarse `401` is the same for an unknown key, a bad signature, a wrong clock, a wrong audience and a replay, so a retry would only spend another.

Every `POST` and `DELETE` carries an `Idempotency-Key`, yours or a generated UUIDv4. No `Authorization` header is sent.

An answer that is not sealed is `Error::Unsigned`; one that does not verify is `Error::Unverified`. The SDK follows no redirect and reads at most 8 MiB of an answer.
