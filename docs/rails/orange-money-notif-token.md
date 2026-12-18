---
title: The Orange notif_token comparison and issue 331
description: Not built, and why enforcing it now would refuse genuine callbacks.
status: unproven
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md

skills:
  - vpay-orange-money
---

# The Orange notif_token comparison and issue 331

Part of [Does the Orange notification carry order_id](/rails/orange-money-order-id).

- **The `notif_token` comparison is not built.** `parse_callback` requires a `notif_token` and fails closed without one, but nothing compares it with the token `webpayment` returned. Since v0.12.0 the port has the place for it (`verify_callback`), and Orange's adapter keeps the default `NotChecked`: nobody has observed whether a real notification's `notif_token` is the one `webpayment` returned, and enforcing an unconfirmed equality would refuse every genuine callback ([RFC-0014](vpay:docs/rfc/0014-verifying-rail-callbacks.md)).

The notification questions are [issue #331](https://github.com/vaam-apps/vpay/issues/331), a human test filed 2026-10-22: three payments in Orange's `dev` environment whose notifications land on a request inspector. It is blocked until someone holds Orange Cameroun Web Payment credentials for `dev`; nobody on the project held them on 2026-10-22.
