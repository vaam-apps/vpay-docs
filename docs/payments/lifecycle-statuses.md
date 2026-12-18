---
title: What each status means to a merchant
description: What to do on each PaymentIntent status.
status: built
sources:
  - docs/flows/payment-lifecycle.md
skills:
  - vpay-payments
---

# What each status means to a merchant

Part of [Payment lifecycle](/payments/lifecycle).

- **`requires_payment_method`.** Created and not confirmed, **or** a charge was declined (`last_payment_error` is set). Confirm it; if the error is set, create a **new** intent to retry.
- **`requires_action`.** Redirect rail: the payer must visit `next_action.redirect_to_url`. Send them there and wait.
- **`processing`.** The rail has the charge and vpay is polling it. Do not ship. Do not open a second intent: on a push rail that prompts the handset again.
- **`succeeded`.** The rail reported the money moved; `amount_received = amount`. Fulfil the order.
- **`canceled`.** Withdrawn before any rail saw it. Nothing will be charged.

A decline carries a `FailureCode`. Which codes are reachable depends on the rail: MTN can produce all eleven, Orange three, Notch Pay six. See [failure codes](/payments/failures).
