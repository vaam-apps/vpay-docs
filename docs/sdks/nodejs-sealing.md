---
title: "Node.js SDK: what it does for you"
description: How VpayClient seals a call through WebAssembly, what it never retries, and where your key lives.
status: built
sources:
  - sdks/nodejs
skills:
  - vpay-sdks
---

# What the SDK does for you

Part of [Node.js SDK](/sdks/nodejs).

`/v1` never accepts an API key, and this SDK sends no token: it only seals ([Signed requests](/api/signed-requests)). You are a registered **Ed25519 public key** (`merchant_clients[].cose_keys` in vpay's configuration), and vpay finds you by the key that signed.

![VpayClient binds the call, the WASM module seals it, the answer is opened under serverKeys](/images/sdks-nodejs-seal.svg){.diagram}

There is no token to cache and no re-authentication.

- A signed request is sent **once** and never retried by the SDK: not on a `5xx`, not on a timeout, and not on vpay's coarse `401`.
- The transport is `node:http(s)` rather than `fetch`, because a sealed `GET` carries a body.
- The SDK follows no redirect and reads at most 8 MiB of an answer.

Your private key either goes in as a seed, and the WebAssembly module signs, or stays in Node behind a `crypto.KeyObject` or a `signer` callback, in which case the module only ever sees the bytes to sign.

A deployment whose `auth.methods` permits `machine_tokens` also accepts a bearer token from other callers ([Authentication](/api/authentication)). This SDK does not speak that half: its token code was deleted, and a token mode is planned (VPA-6), not built.
