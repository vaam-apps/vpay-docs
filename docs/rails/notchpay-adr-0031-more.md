---
title: ADR-0031 conditions three to six
description: Where the exposure is written, how boot says it, and the open question.
status: partial
sources:
  - docs/adr/0031-a-status-read-authenticated-by-a-server-side-key.md

skills:
  - vpay-notchpay
---

# ADR-0031 conditions three to six

Part of [Admitted under ADR-0031](/rails/notchpay-adr-0031).

3. **The exposure is written where an operator reads.** The flow's "Production risks" and comments beside the keys in `config/application.yml`, `.env.example` and the Helm values.
4. **The process says it too.** `ProviderAdapter::accepted_exposure`, logged at `WARN` at every boot of `serve` and `worker`. In livemode boot also needs an explicit acceptance.
5. **Integrity is checked on the answer.** A success counts only for the charge's own amount and currency. Anything else needs an operator (`NeedsReconciliation`).
6. **The written question stays open.** Whether the read can require the private key is unanswered by Notch Pay.
