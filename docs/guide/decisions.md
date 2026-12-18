---
title: Architecture decisions
description: How vpay records decisions as ADRs, and where to find each of the 37 in this release.
status: partial
sources:
  - docs/adr/0001-record-architecture-decisions.md
---

# Architecture decisions

vpay records each significant choice as a numbered **architecture decision record** (ADR) in [`docs/adr/`](vpay:docs/adr/0001-record-architecture-decisions.md). <Release /> has 37, 0001 to 0037.

- [Port and configuration](/guide/decisions-port), [surfaces](/guide/decisions-surfaces): 0002, 0003, 0012, 0022, 0033
- [Routing](/guide/decisions-routing): 0029
- [Status key](/guide/decisions-notchpay), [two-step submit](/guide/decisions-two-step): 0031, 0032
- [TLS and replay](/guide/decisions-privacy), [inventories](/guide/decisions-inventories): 0005, 0028, 0020, 0034
- [Provider sign-in](/guide/decisions-oidc): 0009, 0010
- [Staff sign-in](/guide/decisions-staff): 0017, 0018, 0019, 0030
- [Signed messages](/guide/decisions-signed), [methods](/guide/decisions-auth-methods): 0035, 0036, 0037
- [Customers](/guide/decisions-customers): 0024, 0025, 0027
- [Build and operations](/guide/decisions-operations): 0004, 0013, 0014, 0026
- [Dashboard](/guide/decisions-dashboard), [checkout](/guide/decisions-checkout): 0008, 0015, 0021, 0023
- [Standards](/guide/decisions-standards): 0001, 0006, 0007, 0011, 0016

[Not built](/guide/decisions-unbuilt).

Agents load [vpay-conventions](skill:vpay-conventions). Accepted ADRs are immutable: see [how decisions change](/guide/decisions-supersession).
