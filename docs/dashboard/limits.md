---
title: "Dashboard: what it cannot do"
description: No records, no console key, no writes, no cluster on record.
status: partial
sources:
  - docs/status/frontend.md
  - docs/flows/dashboard/status-styling-and-demo.md
  - docs/status/verification/2026-10-21-dashboard-md3e.md
skills:
  - vpay-dashboard
---

# What it cannot do {#what-it-cannot-do}

Part of [The staff dashboard](/dashboard/).

- **Show any record.** No page reads `/dash/v1` (VP-6b). The demo stack's sign-in therefore ends on the account page.
- **Hold a console key.** The application cannot generate, pair or sign with one until VP-6b, which also decides which credential wins when a browser holds both a session and a key.
- **Anything to a payment.** No write is built, so no `audit_log`.
- **Balances and the ledger, settings, rail health** (slices 4 to 6) are not started; webhook retries and signature replay are not started.
- **Run in a cluster, on record.** The Helm chart templates a Deployment for the application (`dashboard.enabled`, off by default) and a separate `/dash/v1`-only backend tier (`management.enabled`), but no Kubernetes pod of either, or of any other part of the chart, is on record.
