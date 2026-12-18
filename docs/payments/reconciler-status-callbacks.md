---
title: Reconciler callbacks status
description: What is built and proven for callback registration, the route and the signature check.
status: unproven
sources:
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
skills:
  - vpay-reconciler
---

# Reconciler callbacks status

Part of [Reconciler](/payments/reconciler).

- **Callback endpoint registration (`ensure_callbacks`).** <Status s="unproven" /> `callback_registration.rs`: six cases against a WireMock Notch Pay and a real Postgres, one proving an unset `register` asks a Notch Pay account nothing. Never run against a real account. `off` for Notch Pay unless set.
- **Callback route.** <Status s="partial" /> Eleven cases in `provider_callback.rs`. **No rail has ever called it.** MTN's `PUT` or `POST` and Orange's `order_id` are open.
- **Callback signature check (RFC-0014).** <Status s="partial" /> `a_webhook_the_rail_did_not_sign_moves_nothing_and_a_signed_one_settles`, each guard mutation-checked, against WireMock's Notch Pay and a real Postgres. `Verified`, offline, on four real sandbox webhooks (2026-10-24). None through a running vpay.
