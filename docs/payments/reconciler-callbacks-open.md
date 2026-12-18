---
title: Callbacks that never arrive, and open questions
description: A missed callback costs time, not correctness. MTN's PUT and Orange's order_id are open.
status: unproven
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-reconciler
---

# Callbacks that never arrive, and open questions

Part of [Callbacks are hints](/payments/reconciler-callbacks). **A callback that never arrives costs time, not correctness.** MTN's documentation says it sends a callback once, with no retry. No Orange source says either way. Of the rails linked, only Notch Pay's reference mentions retrying, and it asks for a `200`, so whether it counts vpay's `202` as delivered is open. A callback vpay misses is not resent. The ladder queries the rail at its next rung regardless.

Two more questions are open, each costing latency only:

- MTN's own pages disagree on whether it calls back with `PUT` or `POST`. The route is `POST` only, so a `PUT` would be refused.
- Third-party sources describe Orange's notification with no `order_id`, which Orange's parser requires, so every real Orange callback would be a `400`.

Neither is settled, because no real callback has reached vpay.
