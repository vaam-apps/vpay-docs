---
title: "Runbooks: unresolved charges"
description: VpayUnresolvedChargesRising, escalated and not lost.
status: partial
sources:
  - docs/runbooks/unresolved-charges.md
skills:
  - vpay-ops
---

# Unresolved charges {#unresolved-charges}

Part of [Runbooks: incidents](/operate/runbooks-incidents). More: [reading the timeline](/operate/runbooks-unresolved-more).

**When:** `VpayUnresolvedChargesRising` fires: a charge passed its 24-hour escalation with no terminal answer from the rail, or, since v0.11.0, a rail answered something only a person can settle and the charge was escalated at once (`error_kind = 'charge_needs_reconciliation'` on its latest `provider_requests` row; only Notch Pay and Orange raise it).

- The payment is **escalated, not lost**: it is still polled hourly and the intent stays `processing`. The question is whether the payer was debited.
- Read the `provider_requests` timeline, and read its `operation` column first: the same `error_kind` means different things on a `submit` row and on a `query_status` row.
