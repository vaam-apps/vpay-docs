---
title: "Runbooks: test Notch Pay against its sandbox"
description: Part A, the probe.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
skills:
  - vpay-ops
---

# Test Notch Pay against its sandbox {#test-notch-pay-against-its-sandbox}

Part of [Runbooks: running it yourself](/operate/runbooks-self-hosted). Next: [Part B](/operate/runbooks-notchpay-part-b).

**When:** taking the `notchpay` rail to **Notch Pay's real sandbox**, with a Notch Pay test-mode account.

- **Part A** is a probe, `cargo build -p vpay-notchpay --example sandbox_probe`, that asks Notch Pay's sandbox the open questions and writes a redacted report. It runs in phases: a read-only one first, then payments, then webhooks, and a read-only `search` phase that looks a payment up by reference.
- **A7** adds four more: `two-step` (initialize now, process later), `channels` (every outcome number on `cm.mtn` and `cm.orange`), `webhook-receive` (one endpoint at a URL you can read) and `webhook-update`.
