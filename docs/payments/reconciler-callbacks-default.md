---
title: Notch Pay registers no callback by default
description: Since v0.12.0 the operator registers vpay's URL in Notch Pay's dashboard.
status: unproven
sources:
  - docs/runbooks/callback-endpoints.md

skills:
  - vpay-reconciler
---

# Notch Pay registers no callback by default

Part of [Where a rail sends its callbacks](/payments/reconciler-callbacks-register).

**Since v0.12.0 Notch Pay's default is `off`**: with `register` unset, vpay asks a Notch Pay account nothing, and the operator registers vpay's URL in Notch Pay's dashboard ([Notch Pay](/rails/notchpay-callbacks#callbacks)). In the sandbox an endpoint created through Notch Pay's API delivered nothing, and one registered in the dashboard delivered (2026-10-24). A rail with no endpoint registered sends nothing, and its charges settle by polling.
