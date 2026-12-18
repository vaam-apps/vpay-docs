---
title: The prompt-expiry rung is not built
description: prompt_ttl_seconds, prompt_expired_at and the processing milestone do not exist.
status: not-built
sources:
  - docs/flows/reconciler.md
skills:
  - vpay-reconciler
---

# The prompt-expiry rung is not built

Part of [Timers assert nothing](/payments/reconciler-timers).

::: warning Not built
The design has a rung at `prompt_ttl_seconds` (default 900): mark `prompt_expired_at`, clear `next_action`, and emit `payment_intent.processing` with `expired: true` so a merchant's UI can stop saying "check your phone". **None of that exists in <Release />**: no column, no config key, no event. It was deferred deliberately. Only the 24-hour rung runs.
:::
