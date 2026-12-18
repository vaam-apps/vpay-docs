---
title: "Rust SDK: InvalidParams and the id refusal"
description: The v0.9.1 path id refusal and how Error::InvalidParams matches the Node SDK's.
status: built
sources:
  - sdks/rust
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# `InvalidParams` and the id refusal

Part of [Errors](/sdks/rust-errors).

The id refusal is a behaviour change in v0.9.1 with no signature change. Every method that puts an `id` in the path (`retrieve`, `update`, `del`, `confirm`, `cancel`, `expire`, `finalize`, `void`, `mark_uncollectible`, `pay`) returns `Error::InvalidParams { param: "id", .. }` for `""`, `.`, `..` or a longer run of dots. It sends nothing, with one fixed message that never quotes the id.

Those ids used to be sent, and the URL parser resolved them before the request left, so `customers().del("..")` was a `DELETE /v1/`. A caller matching on `Error::Api { status: 404, .. }` for those inputs now gets `InvalidParams`.

## The Node twin

`Error::InvalidParams` carries `param` and `message`, and displays as `invalid request parameter {param}: {message}`.

Its twin in the [Node.js SDK](/sdks/nodejs-errors) is `VpayInvalidParamsError`, which carries the same `param` and writes the same prefix. The id refusal reads byte for byte the same in both; the amount refusal keeps each SDK's own wording.

The Node refusals are `VpayError`s since v0.10.0, and were bare `TypeError`s before.
