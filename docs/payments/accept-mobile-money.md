---
title: Accept a mobile money payment
description: Create a PaymentIntent, confirm it on MTN MoMo, and wait for the rail's final answer.
status: partial
steps: true
sources:
  - sdks/nodejs/README.md
  - sdks/rust/src/resources.rs
  - docs/api/README.md
  - sdks/flutter/vpay_checkout_flutter/lib/src/sheet/checkout_sheet.dart
skills:
  - vpay-payments
  - vpay-sdks
---

# Accept a mobile money payment

The demo stack (`just demo`) has a merchant key and a stub for each rail. Install the `@vaam-apps/vpay-sdk` package or the Rust `vpay-sdk` crate.

## Create the PaymentIntent

Amounts are integer minor units, so `5000` is 5,000 FCFA. Send an `Idempotency-Key` so a retry cannot create a second intent.

::: code-group POST /v1/payment_intents

```ts [TypeScript]
const intent = await vpay.paymentIntents.create(
  {
    amount: 5000, // XAF has no decimals
    currency: "xaf",
    payment_method_types: ["mtn_momo"],
    metadata: { order_id: "1234" },
  },
  { idempotencyKey: "order_1234_attempt_1" },
);
```

```rust [Rust]
let intent = client
    .payment_intents()
    .create(
        CreatePaymentIntentParams {
            amount: 5000, // XAF has no decimals
            currency: "xaf".to_string(),
            payment_method_types: vec![PaymentMethodType::MtnMomo],
            metadata: BTreeMap::new(),
            description: None,
            customer: None,
        },
        RequestOptions::new().with_idempotency_key("order_1234_attempt_1"),
    )
    .await?;
```

```sh [Shell]
# curl cannot sign. This script seals the call for you.
node sdks/nodejs/scripts/vpay-call.mjs POST /payment_intents \
  --data 'amount=5000&currency=xaf&payment_method_types[0]=mtn_momo' \
  --key order_1234_attempt_1
```

:::

## Confirm on a rail

MTN MoMo is a push rail. The payer gets a prompt on their handset and enters a PIN. Orange Money redirects instead: pass a `return_url` and send the payer to `next_action.redirect_to_url.url`.

::: code-group POST /v1/payment_intents/{id}/confirm

```ts [TypeScript]
const confirmed = await vpay.paymentIntents.confirm(intent.id, {
  payment_method_data: {
    type: "mtn_momo",
    mtn_momo: { msisdn: "237670000000" },
  },
});
// confirmed.status === "processing"
```

```rust [Rust]
let confirmed = client
    .payment_intents()
    .confirm(
        &intent.id,
        ConfirmPaymentIntentParams::mtn_momo("237670000000"),
        RequestOptions::new(),
    )
    .await?;
// confirmed.status == IntentStatus::Processing
```

```sh [Shell]
node sdks/nodejs/scripts/vpay-call.mjs POST /payment_intents/$ID/confirm \
  --data 'payment_method_data[type]=mtn_momo&payment_method_data[mtn_momo][msisdn]=237670000000' \
  --key order_1234_confirm_1
```

:::

## Wait for the result

::: warning Processing is not paid.
A confirm returns `processing`, and the final answer can take minutes or hours. Wait for the `payment_intent.succeeded` webhook or poll `retrieve`. A callback never carries a status.
:::

![The five PaymentIntent statuses. requires_payment_method leads to processing, then succeeded. requires_action is for redirect rails only. canceled happens before the rail has the request.](/images/payment-intent-states.svg){.diagram}

If the rail refuses, the intent stays at `requires_payment_method` with `last_payment_error` set. Create a new PaymentIntent to retry. An intent has one charge, forever.

## Show it in a Flutter app

Your server creates a checkout session and returns its `url`. The app opens it in a sheet and gets a typed result once the intent settles.

::: code-group Flutter

```dart [Dart]
final VpayCheckoutResult result = await showVpayCheckoutSheet(
  context,
  sessionUrl: sessionUrl, // from your server
  baseUrl: 'https://api.vpay.example',
  publishableKey: 'pk_test_...',
  merchantName: 'Njangi Store',
);
```

:::

## Next steps

Read [Signed requests](/api/signed-requests) for what every call carries, then [Confirm a PaymentIntent](/api/payment-intents-confirm) for each parameter and error.
