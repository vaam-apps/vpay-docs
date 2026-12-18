---
title: "Runbooks: Notch Pay evidence, B3b, A6 and A7"
description: Three more outcome numbers, refunds, two-step and channels.
status: partial
sources:
  - docs/runbooks/notchpay-sandbox-test.md
  - docs/status/verification/2026-10-22-notchpay-b3b.md
  - docs/status/verification/2026-10-22-notchpay-refunds.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-ops
---

# Evidence: B3b, A6 and A7

Part of [The first runs](/operate/runbooks-notchpay-evidence). Next: [A8 and what is not run](/operate/runbooks-notchpay-evidence-more).

**B3b ran on 2026-10-22** from the same machine: the timeout number failed `payer_timeout`, the canceled number failed `payer_declined` and the Orange number succeeded, each terminal about 12 s after create ([verification](vpay:docs/status/verification/2026-10-22-notchpay-b3b.md)). The probe's refund phase (A6) ran the same day, and every `POST /refunds` answered `403` ([verification](vpay:docs/status/verification/2026-10-22-notchpay-refunds.md)).

**A7 ran on 2026-10-23**, from a cloud session, through the probe and not vpay ([verification](vpay:docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md)): Notch Pay's side of the two-step split and of the per-network channels was measured, and an endpoint created at a public capture inbox through the API received nothing in 21 minutes.
