---
title: "Runbooks: webhook delivery failures"
description: An exhausted delivery, replay and secret rotation.
status: partial
sources:
  - docs/runbooks/webhook-delivery-failures.md
skills:
  - vpay-ops
---

# Webhook delivery failures {#webhook-delivery-failures}

Part of [Runbooks: incidents](/operate/runbooks-incidents). **When:** a delivery reaches `exhausted`, a delivery job is dead-lettered, an event was never fanned out, an endpoint has no secret, or you rotate `MERCHANT_WEBHOOK_SECRET`.

- **vpay never tells a merchant a delivery failed**: no failure event, no email. Their fallback is polling `GET /v1/events`.
- Replay is two writes in one transaction (reset the row, re-enqueue the job); there is no replay endpoint or CLI.
- Rotation: add the new secret _beside_ the old (at most two), restart both workloads, move the receiver, remove the old one. Both SDK verifiers accept any matching `v1=`.
- Most "vpay is not sending webhooks" reports are the receiver: verify the raw bytes, check the clock, and answer inside the 10-second delivery deadline.

_Evidence:_ most of its SQL was executed, including the replay; no replayed delivery has ever been seen reaching a receiver. [docs/runbooks/webhook-delivery-failures.md](vpay:docs/runbooks/webhook-delivery-failures.md) · background: [Webhooks](/api/webhooks)
