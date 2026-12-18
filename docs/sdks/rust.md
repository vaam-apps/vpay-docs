---
title: "Rust SDK"
description: Using the vpay-sdk crate from a Rust merchant server, and where each topic is written.
status: partial
sources:
  - sdks/rust
  - docs/sdks/parity.md
  - examples/merchant-demo
skills:
  - vpay-sdks
  - vpay-merchant-api
---

# Rust SDK

`vpay-sdk` (in `sdks/rust`) is the Rust merchant SDK for vpay's `/v1` API. It implements the same wire contract as the [Node.js SDK](/sdks/nodejs) and is held to putting **byte-identical** request bodies on the wire.

Since <Release /> its sealing code is also the Node SDK's: `sdks/rust/wasm` compiles it to WebAssembly, so the two SDKs sign through one implementation.

It is also the SDK `just demo` runs: `examples/merchant-demo` uses it to walk six payments through both rails to their signed webhooks.

Agents working on this SDK should load [vpay-sdks](skill:vpay-sdks); for the `/v1` contract, [vpay-merchant-api](skill:vpay-merchant-api).

Start with [install](/sdks/rust-install), [what the SDK does for you](/sdks/rust-sealing) and [usage](/sdks/rust-usage). Failures are on [errors](/sdks/rust-errors) and [webhook verification](/sdks/rust-webhooks).
