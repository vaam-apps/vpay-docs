---
title: Codes beyond the default
description: Extra codes within Conflict, Idempotency, InvalidRequest and Rail, and why a decline is charge_declined.
status: built
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# Codes beyond the default

Part of [Errors](/payments/errors). Some categories answer with more than their default `code`. Status, `type`, retry and severity still come from the category.

- **`Conflict`**: `invalid_state`, `resource_conflict` (it already exists), `charge_declined` (a rail's decision), `checkout_session_expired`, `checkout_session_complete`.
- **`Idempotency`**: `idempotency_key_in_use` (same key, different body), `idempotency_key_in_flight` (the first request has not finished).
- **`InvalidRequest`**: `invalid_reference` (the request named a currency, provider or object that does not exist).
- **`Rail`**: `charge_needs_reconciliation` (the rail answered, vpay understood it, and only a person can resolve it; severity `error`, not `warn`).

::: info Why a decline is `charge_declined`, not the `FailureCode`
A decline is a business outcome, not a system failure: `409 charge_declined`, with the specific [failure code](/payments/failures) in the message and on the charge. It is not rendered as the `FailureCode` because `provider_unavailable` already means "`502`, the rail is down, we are retrying", and a merchant branching on `code` must tell that from "your charge was declined, start a new intent".
:::
