---
title: Decision on card, bank and method routing
description: ADR 0029, accepted in part, and what is built.
status: partial
sources:
  - docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md
  - docs/rfc/0008-payment-method-routing.md
  - docs/status/verification/2026-10-23-method-type-routing.md
skills:
  - vpay-conventions
---

# Decision on card, bank and method routing

[0029](vpay:docs/adr/0029-card-and-bank-adapters-and-payment-method-routing.md) is _Accepted in part_.

- A provider that meets four hard rules gets its own adapter.
- A method type is separate from a rail. One charge per intent, no automatic cascading.
- D12 and D13, confirmed 2026-10-23: one method type per wallet network. The payer picks it, the router picks the rail.
- [RFC-0008](vpay:docs/rfc/0008-payment-method-routing.md)'s revision replaced "cheapest first" with a score per checkout. Fees are one component, the order is score then rail code, and no measured quantity moves traffic.
- D14 to D16 still need the maintainer.
- D10, amended 2026-10-24: a decision's outcome is on the `/v1` intent, its record is not.

<Status s="partial" /> Built on 2026-10-23: method types (D6), the candidate filter parts needing no new capability (D7), the recorded decision (D10), and a router with one provisional component, a configured weight. Not built: the fee component (no fee schedule), card and bank adapters, the `pm_…` object. Since v0.14.0 the outcome is `payment_method_details`. Neither SDK can send a method-type confirm.
