---
title: "Webhooks: what a receiver must get right"
description: Five rules for a webhook receiver.
status: built
sources:
  - docs/flows/webhooks.md
skills:
  - vpay-webhooks
---

# What a receiver must get right

Part of [Webhooks](/api/webhooks).

- **Verify the raw bytes.** A framework that parses and re-serialises JSON before verifying breaks every delivery.
- **Try every `v1=`.** During a rotation there are two.
- **Check your clock.** A drifted receiver rejects good deliveries, and vpay records that as an ordinary `4xx`.
- **Dedupe on `event.id` from the verified body**, never on `Vpay-Event-Id`.
- **Do not trust arrival order.** Delivery is at-least-once and unordered: concurrent workers and the retry ladder reorder events. Reason from `event.created` and the object's own `status`.

`examples/webhook-receiver` is a hand-rolled receiver in the repository. [The runbook](vpay:docs/runbooks/webhook-delivery-failures.md) is the operator's side.
