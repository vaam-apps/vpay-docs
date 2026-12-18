---
title: The port's operations, charge calls
description: prepare, submit, query_status and parse_callback.
status: partial
sources:
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
skills:
  - vpay-provider-adapters
---

# The port's operations, charge calls

Part of [The shape of the port](/rails/provider-port-shape). Continues: [callbacks and refunds](/rails/provider-port-operations-more), [the rest](/rails/provider-port-operations-rest).

- [`prepare`](/rails/provider-port-prepare), the first of two calls on a two-step rail.

- **`submit`.** Ask the rail to take a payment. **Idempotent on `reference_id`**: a duplicate must answer `Submitted`, never an error, which makes a same-reference retry after a crash safe. A redirect rail returns its `redirect_url` and key material (`ref_extra`) in one value, so a caller cannot hold one without the other.
- **`query_status`.** The authoritative read, the only thing that moves money. Takes the whole charge, because some rails need the amount and their own token. Must keep working indefinitely.
- **`parse_callback`.** Turns a notification body into **identifiers only, never a status**. Deliberately synchronous, so it cannot make a network call or smuggle a status out of an unauthenticated request.
