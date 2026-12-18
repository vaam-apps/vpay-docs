---
title: "Webhooks: the two-step outbox"
description: How two transactions make sure a succeeded payment is never left without a webhook.
status: built
sources:
  - docs/flows/webhooks/outbox-transactions.md
skills:
  - vpay-webhooks
---

# The two-step outbox

Part of [Webhooks](/api/webhooks).

The failure this design exists to prevent is a succeeded payment with no webhook. Two transactions do it.

![The two-step outbox: the business transaction writes the event, the fan-out creates deliveries, delivery signs and posts](/images/api-webhook-outbox.svg){.diagram}

**TX 1** writes the state change and its `events` row together, so a crash cannot leave one without the other. Every event writer in vpay has this shape.

**TX 2** is separate so the business transaction never depends on reading the endpoint table. `fanout_state` is what lets vpay _find_ an event that has not been fanned out yet. Crash replays are absorbed by unique indexes on the delivery and the job.

One event that can never be fanned out does not block the others. It is retried on later passes and, after five failures, marked `failed` with exactly one `alert = true` log line. Nothing resurrects a `failed` event except a deliberate `UPDATE` from the runbook.
