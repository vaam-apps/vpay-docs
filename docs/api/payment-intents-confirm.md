---
layout: api
title: Confirm a PaymentIntent
description: Submits the intent's one charge to a rail. A push rail answers processing, a redirect rail requires_action. Neither means paid, so wait for the webhook.
status: partial
endpoint:
  method: POST
  path: /v1/payment_intents/{id}/confirm
sources:
  - docs/api/README.md
  - sdks/nodejs/README.md
  - sdks/rust/src/resources.rs
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Confirm a PaymentIntent

::: info Every request is a signed message, and the answer is sealed.
The JSON on this page is what sits inside the seal. [Signed requests](/api/signed-requests) shows how the seal is made.
:::

<VdExamples>

::: code-group Request

```ts [TypeScript]
const confirmed = await vpay.paymentIntents.confirm("pi_...", {
  payment_method_data: {
    type: "mtn_momo",
    mtn_momo: { msisdn: "237670000000" },
  },
});
```

```rust [Rust]
let confirmed = client
    .payment_intents()
    .confirm(
        "pi_...",
        ConfirmPaymentIntentParams::mtn_momo("237670000000"),
        RequestOptions::new(),
    )
    .await?;
// confirmed.status == IntentStatus::Processing
```

```sh [Shell]
# curl cannot sign. This script seals the call.
node sdks/nodejs/scripts/vpay-call.mjs \
  POST /payment_intents/pi_.../confirm \
  --data 'payment_method_data[type]=mtn_momo&payment_method_data[mtn_momo][msisdn]=237670000000' \
  --key order_1234_confirm_1
```

:::

::: code-group Response

```json [200 processing]
{
  "id": "pi_...",
  "object": "payment_intent",
  "amount": 5000,
  "currency": "xaf",
  "status": "processing",
  "next_action": null,
  "last_payment_error": null,
  "metadata": { "order_id": "1234" }
}
```

```json [200 requires_action]
{
  "id": "pi_...",
  "object": "payment_intent",
  "status": "requires_action",
  "next_action": {
    "type": "redirect_to_url",
    "redirect_to_url": { "url": "https://..." }
  }
}
```

```json [404]
{
  "error": {
    "type": "...",
    "code": "resource_missing",
    "message": "..."
  }
}
```

:::

</VdExamples>

## Parameters

<VdParam name="id" type="string" required where="path">

The PaymentIntent to confirm.

</VdParam>

<VdParam name="Idempotency-Key" type="string" required where="header">

One key per attempt. Repeating a key replays the first answer.

</VdParam>

<VdParam name="payment_method_data" type="object">

The instrument, nested under the rail's own code.

</VdParam>

<VdParam name="type" type="string" :depth="1">

The rail's code, such as `mtn_momo` or `orange_money`.

</VdParam>

<VdParam name="mtn_momo[msisdn]" type="string" :depth="1">

Push rails. The payer's number with country code.

</VdParam>

<VdParam name="return_url" type="string">

Redirect rails. Where the payer lands after the rail's page.

</VdParam>

<VdParam name="payment_method_options[type][rail]" type="string">

Pins one rail when several serve the same type. The SDKs cannot send it at <Release />.

</VdParam>

`capture_method` and `application_fee_amount` are refused. vpay has no authorise-then-capture.

## Returns

The PaymentIntent. If the rail declines, `status` stays `requires_payment_method` and `last_payment_error` says why.

## Errors

| Status | Meaning                                                                                                        |
| ------ | -------------------------------------------------------------------------------------------------------------- |
| `400`  | A rail the intent's currency does not allow, a bad `return_url`, or a refused parameter. No charge exists yet. |
| `404`  | No such intent for this merchant. A foreign intent answers the same way.                                       |
| `409`  | `charge_declined`, or the intent's status or its charge forbids a confirm.                                     |
| `502`  | `provider_unavailable`. Retry under the same `Idempotency-Key`.                                                |
