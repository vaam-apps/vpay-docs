---
title: Notch Pay sandbox, 23 and 24 October
description: What the probe measured, and the first real Notch Pay webhooks.
status: partial
sources:
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md
skills:
  - vpay-docs-status
---

# Notch Pay sandbox, 23 and 24 October

Part of [Sandbox evidence](/guide/status-evidence).

On 2026-10-23 the probe, not vpay, measured what v0.12.0 builds on ([the session](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)):

- A payment initialized and never processed waited `pending` for at least an hour, and one processed 300 s after initialize completed.
- MTN's five outcome numbers on `cm.mtn` and Orange's five on `cm.orange` read as on `cm.mobile`. A number from the other network was refused with `422`.
- A webhook endpoint created through Notch Pay's API delivered nothing, so v0.12.0 leaves an account's webhook endpoints alone unless told otherwise. Its listing shows `"url": null`, as does every endpoint's, a working one included.

On 2026-10-24 the probe recorded Notch Pay's first webhooks ([the session](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)): four, for two sandbox payments, sent to a capture endpoint the maintainer registered in Notch Pay's dashboard. Each was signed over the raw body, as vpay checks, and vpay's check verified all four offline. They name the event under `event`, which vpay could not parse until v0.13.0. None went through a running vpay.
