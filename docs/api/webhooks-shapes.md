---
title: "Webhooks: event shapes"
description: The six-key event body and the quirks of charge.refunded, checkout.session.expired, customer.deleted and invoice events.
status: built
sources:
  - docs/flows/webhooks.md
  - docs/flows/webhooks/status-writers.md
skills:
  - vpay-webhooks
---

# Event shapes

Part of [Webhooks](/api/webhooks).

The body is the same six-key `event` that `GET /v1/events` returns, rendered by the same code. Its `data.object` is a snapshot taken at the transition, not a re-read.

```json
{
  "id": "evt_…",
  "object": "event",
  "type": "payment_intent.succeeded",
  "created": 1753401600,
  "livemode": false,
  "data": { "object": { "…": "the payment_intent, verbatim" } }
}
```

## A few shapes to know

- **`charge.refunded` reports an _instructed_ refund, not a returned one.** The refund in `data.object` is `pending`, and nothing in vpay settles a `pending` refund. Its `fee` is always present and always `null`, and `null` is not `0`.
- **`checkout.session.expired`** carries a `checkout.session` whose `url` is always `null` (a hosted `url` carries a secret) and has no `client_secret`. `url: null` does not mean the session was embedded: read `ui_mode`.
- **`customer.deleted`** carries the customer with every identifier already `[redacted]`. See [Customers](/api/customers).
- **`invoice.*` bodies carry `lines.data` empty**; `GET /v1/invoices/{id}` always carries the lines.
