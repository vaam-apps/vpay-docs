---
title: "Notch Pay callbacks"
description: The account must hold a webhook endpoint, and since v0.12.0 vpay asks nothing unless told.
status: unproven
sources:
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-notchpay
---

# Callbacks

Part of [Notch Pay](/rails/notchpay). Notch Pay is not told a callback URL on each payment, so the account must hold a webhook endpoint at `{public_base_url}/provider/notchpay/callback`.

**Since v0.12.0, vpay asks a Notch Pay account nothing unless told to.** With `callbacks.register` unset, or `callbacks: {}`, the rail is `off`: its adapter declares that default (`ProviderAdapter::default_callback_registration`), the worker logs one `info` line at start, and no pass lists or creates anything on the account. An operator wanting callbacks registers vpay's URL in Notch Pay's dashboard for the five payment events. That route delivers: on 2026-10-24 an endpoint the maintainer registered there, at a capture inbox, received four signed payment webhooks for two sandbox payments ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)). Nothing has been delivered to a running vpay by either route.

More: [why callbacks are optional](/rails/notchpay-callbacks-optional).
More: [why `off` is the default](/rails/notchpay-callbacks-default), [register modes](/rails/notchpay-callbacks-modes).
