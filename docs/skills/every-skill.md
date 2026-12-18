---
title: Every skill
description: The generated table of skills, and what newer-than and older-than mean.
sources:
  - skills-lock.json
skills:
  - vpay
  - vpay-conventions
  - vpay-tooling
  - vpay-troubleshooting
  - vpay-docs-status
  - vpay-payments
  - vpay-reconciler
  - vpay-merchant-api
  - vpay-webhooks
  - vpay-provider-adapters
  - vpay-mtn-momo
  - vpay-orange-money
  - vpay-notchpay
  - vpay-frontend
  - vpay-checkout
  - vpay-dashboard
  - vpay-customers
  - vpay-invoices
  - vpay-data-layer
  - vpay-sdks
  - vpay-ops
---

# Every skill

Part of [Agent skills](/skills/). The table is generated at build. It reads each `SKILL.md` from vpay-skills at the pinned commit and compares the skill's own **verified-against** stamp with the vpay release these pages document.

<SkillTable />

::: warning A skill is true of _a_ vpay, not of vpay
A skill marked **newer than** the release was verified against a vpay commit after it, and may describe something this release lacks. One marked **older than** was verified before the release's latest changes. Read the skill's stamp before trusting a version-dependent claim. When the two disagree, trust the repository. See [VERSIONING.md](https://github.com/vaam-apps/vpay-skills/blob/main/VERSIONING.md).
:::
