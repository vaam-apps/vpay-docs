---
title: The Notch Pay sandbox runs
description: Part A (the probe) and Part B (vpay itself), and what predates the signed /v1.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md

skills:
  - vpay-notchpay
---

# The Notch Pay sandbox runs

Part of [Notch Pay status in this release](/rails/notchpay-status).

The runs are in [the runbook section](/operate/runbooks-notchpay-sandbox#test-notch-pay-against-its-sandbox): Part A (the probe) and Part B (vpay itself, steps 5 and B3b). The probe's 2026-10-23 phases measured the two-step split and the per-network channels on Notch Pay's side. The `dashboard-deliveries` phase (runbook A8) recorded the first four webhooks on 2026-10-24, measuring the signature and finding the `event` key. Part B's runs predate <Release />'s signed `/v1`: `examples/merchant-node` used the bearer token `/v1` took then. The runbook now generates vpay's response keys and an Ed25519 signing key, and no Part B run through the signed transport is on record.
