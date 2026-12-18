---
title: Callback signature checks
description: Notch Pay's x-notch-signature is checked since v0.12.0; MTN and Orange are not.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
skills:
  - vpay-reconciler
---

# Callback signature checks

Part of [Callbacks are hints](/payments/reconciler-callbacks). **A rail that signs its callbacks has them checked** ([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md), since v0.12.0). Between finding the charge and moving its poll, the route hands the adapter the headers and raw body (`verify_callback`). Only `notchpay` checks: its `x-notch-signature`, where the rail's Hash Key is configured ([Notch Pay](/rails/notchpay-signatures#webhook-signatures)). MTN and Orange answer `NotChecked`.

A refused callback gets the same `202` and moves nothing. The ladder still asks the rail at its next rung. A verified callback is still only a hint: the check stops an anonymous POST from pulling a signing rail's polls forward. Each verdict is counted on `vpay_provider_callbacks_total{provider,verdict}`.

The check is proven against a WireMock Notch Pay and a real Postgres ([verification](vpay:docs/status/verification/2026-10-23-webhook-signatures.md)). On 2026-10-24 it verified, offline, four real Notch Pay webhooks a capture endpoint recorded, all `Verified`. **None has reached a running vpay** ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)).
