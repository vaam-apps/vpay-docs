---
title: "Runbooks: Notch Pay sandbox, the first runs"
description: Part A on 2026-10-21, Part B, B3b and A6.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
skills:
  - vpay-ops
---

# Evidence: the first runs

Part of [Test Notch Pay against its sandbox](/operate/runbooks-notchpay-sandbox). Next: [B3b, A6 and A7](/operate/runbooks-notchpay-evidence-b3b).

_Evidence:_ written on 2026-10-20. **Part A ran against Notch Pay's sandbox on 2026-10-21**, from a cloud session with the probe's cloud-only `--ca-bundle`, on the maintainer's approval ([verification](vpay:docs/status/verification/2026-10-21-notchpay-sandbox-run.md)). Its answers corrected the adapter (see [Notch Pay](/rails/notchpay)); the webhook step (A4) was not run, so the webhook signature was not measured that day (A8 measured it on 2026-10-24).

**Part B ran the same day**, on the maintainer's own machine, with a Postgres in Docker: three payments through vpay itself, read back from Postgres and the worker's log ([verification](vpay:docs/status/verification/2026-10-21-notchpay-step5.md)). The runbook's commands were corrected from that run.
