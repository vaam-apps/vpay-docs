---
title: "Rust SDK: usage"
description: Creating and confirming a PaymentIntent with the Rust SDK.
status: built
sources:
  - sdks/rust
skills:
  - vpay-sdks
---

# Usage

Part of [Rust SDK](/sdks/rust).

From the crate README, trimmed to one create and confirm:

```rust
use std::collections::BTreeMap;
use std::time::Duration;

use vpay_sdk::payment_intents::{
    ConfirmPaymentIntentParams, CreatePaymentIntentParams, PaymentMethodType,
};
use vpay_sdk::{Client, Credentials, IntentStatus, NextAction, RequestOptions, ServerKeys};

// 32 bytes, unpadded base64url, as `cargo xtask gen-envelope-key` writes it.
let seed = std::fs::read_to_string("./merchant_a.seed")?;
// The two response keys vpay's operator publishes (vpay-server logs them at boot).
let server_keys = ServerKeys::from_base64url(CURRENT_PUB, NEXT_PUB)?;
let client = Client::builder("https://api.vpay.example")
    .credentials(Credentials::ed25519_seed_base64url("merchant_a", &seed)?)
    .server_keys(server_keys)
    .timeout(Duration::from_secs(30))
    .build()?;

let mut metadata = BTreeMap::new();
metadata.insert("order_id".to_string(), "1234".to_string());

let intent = client
    .payment_intents()
    .create(
        CreatePaymentIntentParams {
            amount: 5000,
            currency: "xaf".to_string(),
            payment_method_types: vec![PaymentMethodType::MtnMomo],
            metadata,
            description: Some("Order 1234".to_string()),
            customer: None,
        },
        RequestOptions::new().with_idempotency_key("order_1234_attempt_1"),
    )
    .await?;

let confirmed = client
    .payment_intents()
    .confirm(
        &intent.id,
        ConfirmPaymentIntentParams::mtn_momo("237670000000"),
        RequestOptions::new(),
    )
    .await?;

match confirmed.status {
    IntentStatus::Processing => {}
    IntentStatus::RequiresAction => {
        // Redirect rail (Orange Money): send the payer to the URL.
        if let Some(NextAction::RedirectToUrl { redirect_to_url }) = &confirmed.next_action {
            println!("redirect to {}", redirect_to_url.url);
        }
    }
    IntentStatus::RequiresPaymentMethod => {
        if let Some(err) = &confirmed.last_payment_error {
            println!("refused: {} — {}", err.code, err.message);
        }
    }
    IntentStatus::Succeeded | IntentStatus::Canceled => {}
}
```

Two things the types do for you.

- `ConfirmPaymentIntentParams` has one variant per rail: `mtn_momo(msisdn)` and, since v0.9.0, `notchpay(msisdn)` for the push rails, `orange_money(return_url)` for the redirect rail. They cannot be mixed up.
- There is no `failed` status: a rail refusal returns the intent to `RequiresPaymentMethod` with `last_payment_error` set ([Payment lifecycle](/payments/lifecycle)). `last_payment_error.code` is an open `String` on purpose, so a failure code newer than your SDK still decodes.
