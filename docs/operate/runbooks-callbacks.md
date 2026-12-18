---
title: "Runbooks: callback endpoints"
description: VpayCallbackEndpointUnconfirmed, and what it does and does not mean.
status: partial
sources:
  - docs/runbooks/callback-endpoints.md
skills:
  - vpay-ops
---

# Callback endpoints {#callback-endpoints}

Part of [Runbooks: incidents](/operate/runbooks-incidents). More: [fixing it](/operate/runbooks-callbacks-fix).

**When:** `VpayCallbackEndpointUnconfirmed` fires: for three hours, no pass of the worker's `ensure_callbacks` job confirmed vpay's callback endpoint on a rail that keeps it registered with the account (today only Notch Pay). New in v0.11.0.

- **It never fires for a rail whose `register` is `off`**: the pass skips that rail and counts nothing. Since v0.12.0 that is Notch Pay's default, so on a deployment that leaves `register` unset the alert says nothing about Notch Pay at all, and the operator registers the endpoint in Notch Pay's dashboard. Set `register: check` to have it watch a hand-registered endpoint, which must then carry vpay's description.
- **It costs latency, not money.** Callbacks are hints: every charge still settles by polling, but nothing pulls the poll forward. It is a `warning`, never `critical`.
