---
title: What a missed callback costs
description: Only latency, because the poll ladder reads the charge anyway.
status: partial
sources:
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-provider-adapters
---

# What a missed callback costs

Part of [Callbacks are hints](/rails/provider-port-callbacks). The `202` does not lean on any rail retrying. MTN's documentation says it sends a callback once, has no retry mechanism and recommends polling. No official Orange source says either way. Notch Pay's reference asks for a `200` so that it does not retry, so whether vpay's `202` counts as delivered there is open ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md) § 12, item 12).

A callback a rail sends and vpay misses costs latency: the poll ladder reads the charge anyway.
