---
title: Notch Pay callbacks are optional
description: The worker's read settles every payment; the verification.test ping gets a 400.
status: unproven
sources:
  - docs/flows/adapter-notchpay.md

skills:
  - vpay-notchpay
---

# Notch Pay callbacks are optional

Part of [Notch Pay callbacks](/rails/notchpay-callbacks).

The endpoint is optional for correctness: in every sandbox run the worker's authenticated read settled the payment. Notch Pay asks a receiver for a `200` so that it does not retry, and vpay answers `202`; whether Notch Pay counts that as delivered is open. Saving an endpoint in the dashboard also sends an unsigned `verification.test` ping, not a payment event: vpay answers it `400`, and whether Notch Pay needs a `2xx` there to keep the endpoint is not known.
