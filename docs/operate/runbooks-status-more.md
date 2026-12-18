---
title: "Runbooks: status, Notch Pay and go deeper"
description: The Notch Pay sandbox test, and where the runbooks are.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
skills:
  - vpay-ops
---

# Status, the rest, and go deeper

Part of [Status in this release](/operate/runbooks-status).

- **Notch Pay sandbox test** <Status s="partial" />: Part A (the probe) and Part B (three payments through vpay) run against the sandbox on 2026-10-21, B3b (three more) and A6 (refunds, all `403`) on 2026-10-22, A7 (two-step, channels, a capture endpoint) on 2026-10-23 and A8 (four webhooks to a dashboard endpoint) on 2026-10-24 through the probe; no webhook through a running vpay; A4 and endpoint registration (B4) not run.

The authoritative account of what each page has and has not been exercised against is [docs/runbooks/README.md](vpay:docs/runbooks/README.md).

- [docs/runbooks/README.md](vpay:docs/runbooks/README.md): the index, with each page's evidence
- [Deployment](/operate/deployment) and [Configuration](/operate/configuration)
- Skills: [vpay-ops](skill:vpay-ops), [vpay-docs-status](skill:vpay-docs-status), [vpay-troubleshooting](skill:vpay-troubleshooting)
