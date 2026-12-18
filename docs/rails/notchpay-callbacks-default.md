---
title: Why Notch Pay callbacks default to off
description: An endpoint created through the API delivered nothing in the sandbox.
status: unproven
sources:
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-notchpay
---

# Why Notch Pay callbacks default to off

Part of [Notch Pay callbacks](/rails/notchpay-callbacks). The maintainer chose the default after the sandbox run of 2026-10-23 ([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)). The probe created an endpoint through `POST /webhooks`, the call vpay's own registration makes, at a public URL that could receive.

- Notch Pay listed it with `"url": null`, and nothing reached the URL in 21 minutes.
- `GET`, `PUT` and `DELETE /webhooks/{id}` all answered `404`, so it could not be read, repaired or removed through the API.
- Four payments processed after it existed stayed `processing` for 3 to 55 minutes, where eleven before it settled in about 5 seconds. A correlation, not a shown cause, and one more reason not to write to a merchant's account unasked.

Two things were corrected on 2026-10-24. The listing shows `"url": null` for the dashboard endpoint that delivers too, so the null is how the API lists every endpoint, not proof the URL was dropped. And with the API-created endpoint deleted in the dashboard, two payments were final within about 5 seconds: consistent with it having caused the stall, and still a correlation.
