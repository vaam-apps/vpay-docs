---
title: What partial means in practice
description: Refunds and webhooks, where the limits sit.
status: partial
sources:
  - docs/status.md
skills:
  - vpay-docs-status
---

# What partial means in practice

Part of [What works today](/guide/status).

- **Refunds.** The five `/v1` refund routes and both SDKs' refund surfaces exist. A refund is written as `pending` and `charge.refunded` is emitted. **Nothing settles a `pending` refund**: there is no refund poll ladder, so every refund stays `pending`.
- **Webhooks.** Signing and the two-step outbox are real. Both SDKs and `stripe`'s `constructEvent` have verified delivered signatures. Every receiver has been a container on the same compose network.
- **Infrastructure.** The Helm chart renders and is schema-validated, and the release workflow builds and signs images. **Database backups, PITR and retention are not implemented**, and no backup has been taken ([ADR-0013](vpay:docs/adr/0013-database-backups-and-retention.md) is only _proposed_). Nothing has ever scraped `/metrics`.

More: [the dashboard and MCP](/guide/status-dashboard-mcp).
