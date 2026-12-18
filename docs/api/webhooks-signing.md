---
title: "Webhooks: signing"
description: The Vpay-Signature header, the signed payload, and the four headers on a delivery.
status: built
sources:
  - docs/flows/webhooks/outbox-transactions.md
skills:
  - vpay-webhooks
---

# Signing

Part of [Webhooks](/api/webhooks).

```
Vpay-Signature: t=1753401600,v1=<hex hmac>
```

The signed payload is the literal bytes `"{t}.{raw body}"`, HMAC-SHA256 with the endpoint's secret, hex-encoded. Four headers go out with the body:

<!-- prettier-ignore -->
| Header | Value |
| --- | --- |
| `Content-Type` | `application/json` |
| `Vpay-Signature` | `t=…,v1=…`: one `v1=` per configured secret, so two during a rotation |
| `Stripe-Signature` | the **same string**, byte for byte, so `stripe.webhooks.constructEvent` verifies it |
| `Vpay-Event-Id` | the `evt_…`: a convenience for access logs, **not** covered by the signature |

Verifying it: [the SDK verifiers](/api/webhooks-verify).
