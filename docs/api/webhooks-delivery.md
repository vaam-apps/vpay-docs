---
title: "Webhooks: delivery and the retry ladder"
description: The eight attempts over about 31 hours, and what counts as a failed attempt.
status: built
sources:
  - docs/flows/webhooks/outbox-transactions.md
skills:
  - vpay-webhooks
---

# Delivery and retries

Part of [Webhooks](/api/webhooks).

![A delivery: pending, succeeded on a 2xx, exhausted on the eighth failure, replayed by hand](/images/api-webhook-delivery.svg){.diagram}

- **Eight POSTs over about 31 hours**: the first attempt, then 10 s, 30 s, 2 m, 10 m, 1 h, 6 h, 24 h. Then `exhausted`, with an `alert = true` log line.
- Every rung is measured on the database's clock since vpay 0.6.0 ([ADR-0026](vpay:docs/adr/0026-the-database-clock-schedules-jobs.md)), so a worker host with a skewed clock moves no rung.
- **Every non-2xx walks the whole ladder, `4xx` included.** Answering `410 Gone` does not stop it: a `404` from a receiver mid-deploy looks the same as one meaning "stop". To retire an endpoint, remove it from config.
- **A `3xx` is a failed attempt.** Redirects are refused, because following one would replay a signed body at a host nobody configured.
- **10 seconds end to end** (5 to connect). Acknowledge with a `2xx` first and do your work afterwards.

More: [what happens when delivery fails](/api/webhooks-delivery-failures).
