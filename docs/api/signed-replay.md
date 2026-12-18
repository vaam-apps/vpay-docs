---
title: "Signed requests: the replay cache"
description: How an accepted (kid, cti) is claimed once in Postgres.
status: built
sources:
  - docs/flows/signed-transport.md
skills:
  - vpay-merchant-api
---

# The replay cache

Part of [Signed requests](/api/signed-requests).

Each accepted `(kid, cti)` becomes a row in `envelope_nonces` (migration `0055`), claimed in one `INSERT … ON CONFLICT … WHERE expired … RETURNING` statement.

Two replicas opening the same captured request at the same instant are serialised by the row lock: one gets the row and the other gets the `401`. The comparison reads the database's clock. A database that cannot answer refuses the request.

![The life of a replay-cache row: Unseen, Recorded, refused inside the window, taken over after it, swept hourly](/images/api-replay-row.svg){.diagram}

The cache is Postgres, not Redis or process memory, because every replica and both server Deployments must share it, and vpay runs no Redis.

The worker deletes rows expired for more than five minutes.
