---
title: "Rust SDK: the key"
description: The Ed25519 seed or external signer, and the lack of a token mode.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# The key

Part of [What the SDK does for you](/sdks/rust-sealing).

The key is an Ed25519 seed, or an external signer for a key held in a KMS. `build()` fails without credentials or without server keys; there is no trust on first use.

A deployment that also permits bearer tokens accepts them from other callers ([Authentication](/api/authentication)). This SDK has no token mode (planned as VPA-6, not built).
