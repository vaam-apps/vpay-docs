---
title: "Dashboard: status, the rest"
description: Pages that read /dash/v1, a console key, writes, later slices and Kubernetes.
status: partial
sources:
  - docs/status/frontend.md
  - docs/status/verification/2026-10-21-dashboard-hydration.md
  - docs/status/verification/2026-10-26-dashboard-cratestack-refine.md
  - docs/flows/dashboard.md
skills:
  - vpay-dashboard
---

# Status, the rest

Part of [Status in this release](/dashboard/status).

- **Pages that read `/dash/v1` (Overview, payments, the four lists)** <Status s="not-built" />: deleted in VP-6a; VP-6b restores them and ten of the nineteen deleted end-to-end cases.
- **A console key held by the application** <Status s="not-built" />: VP-6b.
- **Writes and `audit_log`** <Status s="not-built" />: refused at the boundary; ADR-0008's writes are designed, unbuilt.
- **Slices 4 to 6** <Status s="not-built" />: not started.
- **Running in Kubernetes** <Status s="not-built" />: chart templates exist; no pod is on record.

vpay's own summary in [dashboard.md § Status](vpay:docs/flows/dashboard.md#status) still describes the pages v0.15.0 had; the authority for this release is [status/frontend.md](vpay:docs/status/frontend.md), which says what VPA-5a built and what VP-6b must restore. Overall standing is on [Status](/guide/status).
