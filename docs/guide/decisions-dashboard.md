---
title: Decisions on the dashboard and SDK parity
description: ADRs 0008 and 0015.
status: partial
sources:
  - docs/adr/0008-dashboard-scope.md
  - docs/adr/0015-sdk-parity.md
skills:
  - vpay-conventions
---

# Decisions on the dashboard and SDK parity

Part of [Architecture decisions](/guide/decisions).

- [0008](vpay:docs/adr/0008-dashboard-scope.md) **The dashboard observes.** Accepted, writes not built, credential superseded by 0036. It acts on records, never configuration, and never holds a merchant secret. A 2026-09-20 addendum: `/dash/v1` mounts reads only; the per-record writes are designed but unbuilt. <Status s="not-built" /> The OIDC session it assumed is superseded; the rule stands.
- [0015](vpay:docs/adr/0015-sdk-parity.md) **Merchant SDKs are held to parity.** Accepted. `sdks/rust` and `sdks/nodejs` agree capability by capability, checked by machine. A capability lands in both in one PR, or is a dated gap with an owner.
