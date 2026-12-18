---
title: Where a rail sends its callbacks
description: A capability decides the callback URL; ensure_callbacks can register Notch Pay's.
status: unproven
sources:
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/runbooks/callback-endpoints.md
skills:
  - vpay-reconciler
---

# Where a rail sends its callbacks

Part of [Callbacks are hints](/payments/reconciler-callbacks). It is a capability, `Capabilities::callback_url_mode`. MTN and Orange are told the URL on every submit. Notch Pay holds it registered against the merchant's account.

The worker's sixth singleton, `ensure_callbacks`, can keep it there ([RFC-0013](vpay:docs/rfc/0013-vpay-registers-its-own-callbacks.md)). With a rail's `callbacks.register: ensure` it lists the account's endpoints at every worker start and hourly, and creates vpay's when missing. With `check` it only lists and reports. It never modifies or deletes an endpoint, and is proven against a WireMock Notch Pay only.

A rail is checked under a database lock, so two passes never check it at once. Since v0.14.1 a check the rail refused or did not answer releases the lock before returning. Before, a pass started right after could find it held, report the rail `locked` and leave it unchecked until the next pass an hour later ([verification](vpay:docs/status/verification/2026-10-25-callback-lock-release.md)).
