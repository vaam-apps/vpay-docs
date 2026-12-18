---
title: "Rust SDK: webhook verification"
description: Verifying a delivery with webhooks::verify.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# Webhook verification

Part of [Rust SDK](/sdks/rust).

```rust
use vpay_sdk::webhooks::{self, DEFAULT_TOLERANCE};

// The RAW request body must be used. A parsed-and-reserialised body breaks
// the HMAC — do not run a JSON body parser before this.
let event = webhooks::verify(raw_body, signature_header, secret, DEFAULT_TOLERANCE)?;

match event.kind.as_str() {
    "payment_intent.succeeded" => {
        let intent = event.payment_intent()?;
        println!("{} succeeded", intent.id);
    }
    _ => {}
}
```

It compares in constant time, accepts a second `v1=` during rotation, and holds its header grammar byte for byte to the Node verifier's.

It does not dedupe: keep a unique index on processed event ids. See [Webhooks](/api/webhooks).
