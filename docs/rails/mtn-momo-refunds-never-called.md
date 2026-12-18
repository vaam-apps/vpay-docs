---
title: MTN refunds have never been called
description: Written and WireMock-proven, never called against MTN.
status: unproven
sources:
  - docs/flows/adapter-mtn-momo.md

skills:
  - vpay-mtn-momo
---

# MTN refunds have never been called

Part of [MTN refunds via Disbursements](/rails/mtn-momo-operations).

::: danger Written, WireMock-proven, rail-unproven: never called
**MTN's Disbursements product has never been called by vpay**, not in production, not in the sandbox. No real Disbursements credential exists in the project. In `config/application.yml` the three keys are empty, so on every deployment `refund` answers `ProviderError::Config`. Only the e2e and demo compose stack carries stub values, aimed at WireMock. And an accepted transfer leaves the refund `pending` forever: the port has no refund status read. **No rail has ever refunded anything.**
:::
