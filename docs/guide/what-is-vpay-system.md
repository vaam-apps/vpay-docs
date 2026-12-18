---
title: The shape of the system
description: One binary with several modes, and the surfaces it serves.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md
skills:
  - vpay
---

# The shape of the system

Part of [What is vpay](/guide/what-is-vpay). vpay ships **one binary**, `vpay-server`. With no subcommand it serves the API. `vpay-server worker` runs the job loop: it polls rails, settles charges, delivers webhooks and escalates stuck payments. `vpay-server staff add` creates a dashboard account; `staff pair-key` and `staff revoke-key` attach and end a console key. Both long-running modes share one Postgres.

Surfaces: [the table](/guide/what-is-vpay-surfaces).

Since v0.12.0 the callback route checks Notch Pay's signature, where its Hash Key is configured, before a callback may pull a poll forward. Since v0.13.0 it reads the event name under `event`, as Notch Pay's real webhooks send it.

`GET /v1/balance` is not routed and answers an honest `404`. A refund can be created, but a `201` does not mean money came back: nothing in <Release /> settles a `pending` refund, and no rail has ever refunded anything.
