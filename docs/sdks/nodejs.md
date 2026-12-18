---
title: "Node.js SDK"
description: Using @vaam-apps/vpay-sdk from a merchant server, and where each topic is written.
status: partial
sources:
  - sdks/nodejs
  - docs/sdks/parity.md
  - examples/merchant-node
skills:
  - vpay-sdks
  - vpay-merchant-api
---

# Node.js SDK

`@vaam-apps/vpay-sdk` is the Node.js merchant SDK for vpay's `/v1` API. It runs on your server, holds your Ed25519 key, and since <Release /> **seals every call and opens every answer**. Your code reads like a Stripe integration while each request on the wire is a signed message instead of a call with an API key.

The sealing is not reimplemented in TypeScript: it is the Rust SDK's own code, compiled to WebAssembly (`sdks/rust/wasm`). It has zero runtime dependencies and needs Node.js `>=22.11.0`.

Agents working on this SDK should load [vpay-sdks](skill:vpay-sdks); for the `/v1` contract it implements, [vpay-merchant-api](skill:vpay-merchant-api).

Start with [install](/sdks/nodejs-install), then [what the SDK does for you](/sdks/nodejs-sealing), [usage](/sdks/nodejs-usage) and [configuration](/sdks/nodejs-config). Failures are on [errors](/sdks/nodejs-errors) and [webhook verification](/sdks/nodejs-webhooks); the tests are on [what its tests talk to](/sdks/nodejs-tests).
