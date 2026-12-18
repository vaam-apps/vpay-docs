---
title: "Runbooks: Notch Pay sandbox, A7, A8 and what is not run"
description: Two-step, channels, dashboard webhooks and the limits.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-ops
---

# Evidence: A8 and what is not run

Part of [B3b, A6 and A7](/operate/runbooks-notchpay-evidence-b3b).

**A8 ran on 2026-10-24**, also through the probe ([verification](vpay:docs/status/verification/2026-10-24-notchpay-dashboard-webhooks.md)): an endpoint the maintainer registered in the dashboard received four signed payment webhooks for two payments, each signed over the raw body, and the adapter's `verify_callback` answered `Verified` for all four offline. They name the event under `event`, which vpay could not parse before v0.13.0.

**B4 and A4 have not been run.** It is evidence about Notch Pay's sandbox only: no production, no live key, no refund, no webhook through a running vpay, no endpoint registered by vpay, and through vpay the one-call build only, not the two-step submit or the per-network channels. The profile configures no signing secret, so the run also says nothing about vpay's signature check. Part B's runs predate the signed `/v1` of <Release />; the runbook's Part B now generates vpay's response keys and an Ed25519 signing key for the merchant, and no run of that version is on record. [docs/runbooks/notchpay-sandbox-test.md](vpay:docs/runbooks/notchpay-sandbox-test.md) · background: [Notch Pay](/rails/notchpay)
