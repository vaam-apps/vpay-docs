---
title: "Rust SDK: what is not built"
description: "The gaps of the Rust SDK: timeouts, retries, async-stripe and a published crate."
status: not-built
sources:
  - sdks/rust
  - docs/sdks/parity.md
skills:
  - vpay-sdks
---

# Not built

Part of [Status in this release](/sdks/rust-status).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| A timeout test, a retry policy | <Status s="not-built" /> | dated ⛔ rows |
| An `async-stripe` sealing transport | <Status s="not-built" /> | dated ⛔: the thing that signs must own the transport, and `async-stripe` has no seam for it |
| Published crate | <Status s="not-built" /> | `publish = false` |

The full record is the Rust column of [docs/sdks/parity.md](vpay:docs/sdks/parity.md) and the crate's own [README](vpay:sdks/rust/README.md).

## Go deeper

- [sdks/rust/README.md](vpay:sdks/rust/README.md): the whole API, the parity table between languages, the mutation list
- [examples/merchant-demo/README.md](vpay:examples/merchant-demo/README.md): the six steps and the outcome table
- [sdks/rust/examples/create_and_confirm.rs](vpay:sdks/rust/examples/create_and_confirm.rs)
- [SDK overview](/sdks/) and [Node.js SDK](/sdks/nodejs)
