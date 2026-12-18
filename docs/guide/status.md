---
title: What works today
description: What vpay actually does at this release, area by area, and what is unproven.
status: partial
sources:
  - README.md
  - docs/status.md
skills:
  - vpay-docs-status
---

# What works today

This page says what vpay <Release /> actually does. Most other pages describe how vpay is _designed_ to work; this one is the honest summary. Its source is vpay's [`docs/status.md`](vpay:docs/status.md), which a build gate reads, so it cannot silently fall behind the code.

::: warning vpay is in live testing, not generally available
Its maintainers are testing it for live use on some clusters (the owner's statement, 2026-10-21). That adds no evidence: at <Release /> no result is recorded, so what is marked unproven is still unproven. Check a feature's status before you rely on it.
:::

A <Status s="partial" /> chip means some of an area is real. On vpay's side every 🟡 and ⛔ is there because a test says so, and nothing is ✅ unless a test would fail if it broke.

- [Backend and data layer](/guide/status-backend)
- [Adapters](/guide/status-adapters), [Notch Pay](/guide/status-notchpay)
- [Frontend and infrastructure](/guide/status-frontend)
- [SDKs and plugins](/guide/status-sdks)
- [Where partial means partial](/guide/status-partial), [dashboard and MCP](/guide/status-dashboard-mcp)
- [Unimplemented paths](/guide/status-notimplemented)
- [This release](/guide/status-release)
- [Sandbox evidence and the road to an MVP](/guide/status-evidence)
