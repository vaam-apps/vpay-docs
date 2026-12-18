---
title: The Notch Pay channel follows the payer's network
description: cm.mtn, cm.orange or cm.mobile, and a wrong-network number as invalid_payer.
status: unproven
sources:
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
skills:
  - vpay-notchpay
---

# The channel follows the payer's network

Part of [the push payment](/rails/notchpay-payment). Notch Pay is the first rail serving two payment-method types, `mtn_wallet` and `orange_wallet`, so the [router](/rails/provider-port) can choose it for either. `submit` sends `cm.mtn` for a charge of type `mtn_wallet`, `cm.orange` for `orange_wallet`, and `settings.channel` (`cm.mobile`) for a charge confirmed by the rail code `notchpay`, which carries no type.

This is proven against a WireMock Notch Pay whose request journal shows the channel sent ([verification](vpay:docs/status/verification/2026-10-23-method-type-routing.md)). vpay itself has not sent `cm.mtn` or `cm.orange` to Notch Pay. The probe has: every MTN outcome number on `cm.mtn` and every Orange one on `cm.orange` read what it read on `cm.mobile`, each within about 5 seconds.

More: [a wrong-network number](/rails/notchpay-wrong-network).
