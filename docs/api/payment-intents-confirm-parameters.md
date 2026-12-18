---
title: "Confirm a PaymentIntent: parameters"
description: The path, header and body parameters of POST /v1/payment_intents/{id}/confirm.
status: partial
sources:
  - docs/api/README.md
  - sdks/nodejs/README.md
  - sdks/rust/src/resources.rs
skills:
  - vpay-merchant-api
  - vpay-payments
---

# Confirm a PaymentIntent: parameters

Part of [Confirm a PaymentIntent](/api/payment-intents-confirm).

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
