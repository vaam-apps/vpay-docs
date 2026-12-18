---
title: The Notch Pay crash window
description: Committing the reference before the prompt leaves three recoverable states.
status: unproven
sources:
  - docs/status/verification/2026-10-23-two-step-submit.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-notchpay
---

# The crash window, closed on vpay's side

Part of [the push payment](/rails/notchpay-payment). Notch Pay's reference exists only in the initialize answer, and the sandbox's `GET /payments?search=` does not find a payment by vpay's reference. Before 2026-10-23 a crash between prompt and storing the reference left a payment vpay could not read. Now the reference is committed before anything prompts, so a crash leaves one of three states:

- **A `prepare` row, no `trx.…`, no `submit` row.** The retried `prepare` meets `409`. Nobody was prompted, so the charge fails `provider_unavailable` and the payer can try again.
- **The `trx.…` held, no `submit` row.** The retry skips `prepare` and prompts by the held reference: one initialize, one process.
- **The `trx.…` held, an unanswered `submit` row.** The poll reads by the held reference. Nothing is sent again.

More: [the one-call build](/rails/notchpay-crash-window-old).
More: [the probe](/rails/notchpay-crash-window-probe).
