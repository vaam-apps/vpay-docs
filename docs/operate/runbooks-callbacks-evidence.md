---
title: "Runbooks: callback endpoints, limits and evidence"
description: What the alert cannot see.
status: partial
sources:
  - docs/runbooks/callback-endpoints.md
skills:
  - vpay-ops
---

# Limits and evidence

Part of [Callback endpoints](/operate/runbooks-callbacks).

- It cannot fire before a worker's second pass, an hour after it starts, and it does not see whether callbacks actually arrive.

_Evidence:_ written with the rule on 2026-10-23; the rule is tested by `promtool` against synthetic series only, and the registration it watches has never run against a real Notch Pay account. [docs/runbooks/callback-endpoints.md](vpay:docs/runbooks/callback-endpoints.md) · background: [Notch Pay](/rails/notchpay-callbacks#callbacks)
