---
title: Notch Pay accounts and legal entities
description: One deployment per legal entity, and what is not yet checked.
status: partial
sources:
  - docs/flows/adapter-notchpay.md
skills:
  - vpay-notchpay
---

# Notch Pay accounts and legal entities

Part of [Notch Pay configuration](/rails/notchpay-callbacks-config). The keys are the merchant's own Notch Pay account's. Provider credentials are configured once per rail, so every merchant on a deployment collects into that one account.

Since the maintainer's decision of 2026-10-22 the rule is one deployment per **legal entity**, not per merchant: projects of one company may share a deployment, and a merchant that is another company, a subsidiary included, needs its own ([RFC-0009](vpay:docs/rfc/0009-provider-accounts-per-merchant.md), revised, a draft). Its phase A, which would make vpay refuse a second company at boot, is not built, so nothing in code checks this yet. Whether Notch Pay lets a company hold an account at all is open (RFC-0012 § 10 item 10).
