---
title: The callback route has no rate limit
description: A callback can pull a poll forward at roughly one status query per worker claim.
status: partial
sources:
  - docs/flows/reconciler.md

skills:
  - vpay-provider-adapters
---

# The callback route has no rate limit

Part of [The Notch Pay signature check](/rails/provider-port-callbacks-verify).

::: warning The callback route has no rate limit
A job due within ten seconds (the ladder's first rung) is left alone, but a charge parked further out is brought forward by every callback. A caller knowing a live charge's reference can hold it at roughly one authenticated status query per worker claim. vpay's docs state there is **no rate limit**, per charge or per source. Since v0.12.0 that caller needs a valid signature on Notch Pay when the deployment holds its signing secret. MTN and Orange sign nothing, so a reference is enough.
:::
