---
title: Callbacks are hints
description: The callback route answers 202, extracts identifiers only and pulls a poll forward.
status: unproven
sources:
  - backends/crates/vpay-api/src/provider_callback.rs
skills:
  - vpay-reconciler
---

# Callbacks are hints

Part of [Reconciler](/payments/reconciler). A callback never changes state. `POST /provider/{code}/callback` extracts identifiers only (the adapter's `parse_callback` cannot return a status), looks the reference up, asks the adapter to check the callback, and in one transaction enqueues the charge's poll (a no-op if it exists) and pulls it forward. The authenticated status query alone moves money.

![What the callback route does](/images/payments-callback-route.svg){.diagram}

- A `{code}` naming no rail this process links is a `404`, identical to the router's fallback.
- A body no such rail could have sent is a `400`.
- Anything else is `202`, whether or not the reference names a charge, so an unauthenticated endpoint is no oracle for "does this charge exist". A failed check is `202`, nothing moved, logged at warn.

It pulls a poll forward only if the poll is parked beyond the ladder's first rung (10 s), and refuses a leased or dead-lettered one, so an unauthenticated caller cannot spend a rail request on a poll about to happen anyway. There is **no rate limit** beyond that, and **no rail has ever called it**: every body it parsed was transcribed from vpay's own adapter docs.

Next: [signatures](/payments/reconciler-callbacks-verify).
