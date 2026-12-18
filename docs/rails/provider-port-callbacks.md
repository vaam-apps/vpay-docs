---
title: Callbacks are hints to the port
description: parse, verify, pull the poll forward, then an authenticated status query settles.
status: partial
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-provider-adapters
---

# Callbacks are hints to the port

Part of [The provider port](/rails/provider-port). MTN and Orange send no signature or shared secret, so anyone who can reach their callback URLs can post anything. Notch Pay signs its webhooks, and since v0.12.0 vpay checks the signature (`verify_callback`, [RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)). Either way a callback is only a _hint to look sooner_:

![A rail callback pulls the poll forward and settles nothing](/images/rails-provider-callbacks.svg){.diagram}

1. `parse_callback` extracts identifiers and nothing else. The body's `status` field is not read.
2. The route finds the charge the identifiers name, then asks `verify_callback`. `Invalid` or `Unavailable` stops here: the same `202`, nothing enqueued.
3. Otherwise `POST /provider/{code}/callback` uses the identifiers only to bring the charge's `poll_charge` job forward, enqueueing it first if none is queued. It never writes charge or intent state, and discards any key material the adapter extracted.
4. The worker runs the **authenticated** `query_status`, and that settles the charge.

More: [what the route answers](/rails/provider-port-callbacks-route).
More: [the signature check](/rails/provider-port-callbacks-verify), [what a missed callback costs](/rails/provider-port-callbacks-retry).
