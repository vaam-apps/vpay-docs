---
title: Callback verdicts
description: Which verdicts enqueue a poll and which move nothing.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md

skills:
  - vpay-reconciler
---

# Callback verdicts

Part of [Callback signature checks](/payments/reconciler-callbacks-verify).

Verdicts `Invalid` or `Unavailable` move nothing. `Verified`, `NotChecked` and `NoSecret` enqueue the poll.
