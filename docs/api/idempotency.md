---
title: "Idempotency-Key is required on every POST"
description: The key's rules on /v1 and what each repeat of a call answers.
status: built
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# `Idempotency-Key` is required on every `POST`

Part of [Payment methods, idempotency and refunds](/api/requests).

This is stricter than Stripe, where the header is optional. A `POST` without one is a `400` naming `idempotency_key`, before anything is created.

Keys are 1–255 printable-ASCII bytes, scoped to your merchant, and kept for 24 hours. The worker's hourly `sweep_expired` job deletes expired ones.

Both vpay SDKs, and stripe-node, send one on every `POST` automatically, so in practice this only bites a hand-rolled client.

<!-- prettier-ignore -->
| What you did | What you get |
| --- | --- |
| Same key, same body, first call finished | the stored response, byte for byte |
| Same key, different body | `400` `idempotency_error` / `idempotency_key_in_use` |
| Same key, first call still running | `400` `idempotency_error` / `idempotency_key_in_flight` |
| First call answered `5xx` | the key is released; the retry re-executes |
| Deployment changed under a replay | the replay still answers what the original did |

Stripe answers `409` for a key still in flight; vpay answers `400`, because the status comes from the error's category. Branch on `code`, which is distinct either way.
