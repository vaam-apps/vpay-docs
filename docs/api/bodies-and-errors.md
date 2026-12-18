---
title: "Merchant API: bodies and errors"
description: How a /v1 request body is encoded, and the error envelope every refusal uses.
status: built
sources:
  - docs/api/README.md
  - docs/flows/merchant-auth/resource-contract.md
skills:
  - vpay-merchant-api
---

# Bodies and errors

Part of [Merchant API](/api/).

## Request bodies

Bodies are `application/x-www-form-urlencoded`, bracket-nested the way Stripe's SDKs send them: `metadata[order_id]=1234` and `payment_method_types[0]=mtn_momo`. The unindexed `[]` spelling is accepted too.

- A JSON body is refused with a `400` telling you to send a form.
- A body over **64 KiB** is refused.
- Since v0.12.0 a confirm's `payment_method_options` must be a map. A plain string there is refused, where it used to be accepted.
- Amounts are integer minor units: see [Money](/payments/money).

## The error envelope

Every non-2xx response the API renders is Stripe's envelope, sealed like any other answer when the request was signed.

```json
{
  "error": {
    "type": "invalid_request_error",
    "code": "…",
    "message": "…",
    "param": "…"
  }
}
```

The status, `type` and `code` are derived from one classification of the failing error, never chosen per handler, so the same failure always gets the same answer. `message` never carries hosts, table names or credentials.

## What is not the envelope

- A `405` (right path, wrong method) and a `413` (body too large) are produced above the renderer and carry an empty or plain-text body.
- A refusal by the signed transport is one coarse, unsigned `401` whatever the cause ([Signed requests](/api/signed-refusals)).

The full category table is on [Errors](/payments/errors).
