---
title: "Webhooks: when delivery fails"
description: What vpay recovers, and what it never tells a merchant.
status: partial
sources:
  - docs/flows/webhooks/events-api-and-recovery.md
  - docs/runbooks/webhook-delivery-failures.md
skills:
  - vpay-webhooks
---

# When delivery fails

Part of [Delivery and retries](/api/webhooks-delivery).

- **A lost job is recovered, an exhausted delivery is not.** A background scan every 10 minutes re-enqueues `pending` deliveries whose job vanished. It does not touch `exhausted` rows or dead-lettered jobs.
- **There is no replay endpoint and no CLI.** Replay is two SQL statements in a `psql` session.
- **vpay never tells the merchant a delivery failed.** There is no `webhook.failed` event, no email and no dashboard view.
- `GET /v1/events` is the merchant's fallback, and they have to poll it.

The operator's side is [the runbook](vpay:docs/runbooks/webhook-delivery-failures.md).

## Go deeper

- [Outbound webhooks](vpay:docs/flows/webhooks.md)
- [Which transition writes which event](vpay:docs/flows/webhooks/status-writers.md)
- [Runbook: rotate the OAuth signing key](vpay:docs/runbooks/rotate-signing-key.md)
