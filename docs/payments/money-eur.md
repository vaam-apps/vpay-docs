---
title: Why EUR appears at all
description: MTN's sandbox accepts only EUR, so amounts there are notional.
status: partial
sources:
  - docs/flows/money.md
skills:
  - vpay-payments
---

# Why EUR appears at all

Part of [Money](/payments/money). MTN's sandbox rejects XAF and accepts only EUR. That is a property of a **provider profile**, set in configuration, never a code branch. A side effect: anyone testing against the sandbox exercises the two-decimal path daily.

::: warning Amounts on a EUR profile are notional
No foreign exchange happens or is implied. The first real-rail call in vpay's history (MTN's sandbox, 2026-09-15) was a EUR intent for this reason.
:::

::: details The demo stack puts both rails on XAF: do not read that as "MTN accepts XAF"
The overlay `just gen-demo-keys` writes (`.e2e/application-demo.yml`) puts both rails on XAF. The demo shop prices in XAF and offers both rails, and `currencies_agree` refuses a confirm whose rail settles in a different currency from the intent. That stack talks to WireMock, not MTN, and no MTN stub matches on currency. `config/application.yml` and `config/application-sandbox.yml` still put `mtn_momo` on EUR.
:::
