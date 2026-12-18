---
title: "Rust SDK: install"
description: The crate is a workspace member, not on crates.io.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# Install

Part of [Rust SDK](/sdks/rust).

The crate is a workspace member and is **`publish = false`**: it is not on crates.io. Depend on it by path from inside the vpay workspace:

```toml
[dependencies]
vpay-sdk = { path = "sdks/rust" }
```

```bash
cargo nextest run -p vpay-sdk    # or: just test-sdk-rust
```

Every request method is `async` and needs a `tokio` runtime.

TLS is rustls with Mozilla's **vendored** root bundle, never OpenSSL. The crate builds its own rustls config and installs no process-wide crypto provider.

One consequence: a merchant behind a TLS-intercepting proxy with a private CA is not trusted, and there is no setting for that.
