---
title: What the sandbox runs did not touch
description: The limits of the evidence, one by one.
status: unproven
sources:
  - docs/status/mvp.md
  - docs/status/infrastructure.md
skills:
  - vpay-docs-status
---

# What the sandbox runs did not touch

Part of [Sandbox evidence](/guide/status-evidence).

- Notch Pay's payer numbers were its documented sandbox outcome numbers, not real payers.
- **Orange's redirect rail has never been called.** One Orange sandbox number ran through vpay on Notch Pay, which prompts the payer as MTN's does.
- **Notch Pay's production has never been called** and no live key was used. **No Notch Pay webhook has reached a running vpay**, and vpay has never registered a webhook endpoint on a real Notch Pay account. Since v0.12.0 it checks the callback signature, through its route only on stub deliveries, and offline on the four real webhooks of 2026-10-24.
- **No webhook has reached a merchant endpoint** outside the repository.
- **No rail has refunded anything.** MTN's Disbursements product, which an MTN refund is, has never been called. `orange_money::refund` and `notchpay::refund` are `NotImplemented`, and Notch Pay's sandbox answered `403` to the probe's refunds.
- **No cluster run is on record.** The owner reported live testing on some clusters on 2026-10-21, but no result is recorded at <Release />.
- **Every sandbox run predates <Release />'s signed `/v1`.** The MTN and Notch Pay payments used the bearer token `/v1` took then. Both runbooks now generate signing keys; neither was re-run through the signed transport.
