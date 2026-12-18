---
title: "Webhooks: the event types"
description: The fifteen Stripe event types vpay can write, and what writes each.
status: built
sources:
  - docs/flows/webhooks.md
  - docs/flows/webhooks/status-writers.md
skills:
  - vpay-webhooks
---

# Only real Stripe event types

Part of [Webhooks](/api/webhooks).

The vocabulary is fifteen types, closed by a database CHECK so nothing else can be written. A custom type would be silently dropped by any merchant using stripe-node's typed event union or an exhaustive `switch`. That is why a late success is a plain `payment_intent.succeeded` and not something new.

<!-- prettier-ignore -->
| Type | Written by |
| --- | --- |
| `payment_intent.created`, `.processing` | **nothing**: events are for terminal transitions only |
| `payment_intent.succeeded` | the settlement transaction |
| `payment_intent.payment_failed` | the settlement transaction, **and** a decline at submit |
| `payment_intent.canceled` | `POST /v1/payment_intents/{id}/cancel` |
| `charge.refunded` | `POST /v1/refunds` |
| `charge.refund.updated` | a refund's metadata update, cancel, or a rail refusing it |
| `checkout.session.expired` | the hourly expiry sweep (not a merchant's own `expire`) |

The customer and invoice types are on [billing events](/api/webhooks-events-billing). The shapes are on [event shapes](/api/webhooks-shapes).
