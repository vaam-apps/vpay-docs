---
title: A closed session refuses the confirm
description: The 24-hour horizon is a promise, not a notification.
status: built
sources:
  - docs/flows/hosted-checkout.md

skills:
  - vpay-checkout
---

# A closed session refuses the confirm

Part of [Checkout session lifecycle](/checkout/hosted-lifecycle).

A session no longer `open` also **refuses the confirm**: both `POST /v1/payment_intents/{id}/confirm` and its browser twin answer `409 checkout_session_expired` for an intent whose newest session is expired, even an `open` one past its horizon the sweep has not reached. That makes the 24-hour horizon a promise rather than a notification.
