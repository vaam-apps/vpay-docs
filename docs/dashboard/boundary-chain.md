---
title: "Dashboard: between a request and a row"
description: The four checks, and why read-only is structural.
status: partial
sources:
  - docs/flows/dashboard.md
  - docs/adr/0008-dashboard-scope.md
skills:
  - vpay-dashboard
---

# Between a request and a row

Part of [The boundary](/dashboard/boundary).

1. **The credential.** A signature from a live console key, or, where `human_login` is served, a token whose audience is the dashboard client, whose `vpay_merchant_id` claim is the dashboard's tenant and which carries its single scope. No `client_credentials` token can carry that claim.
2. **The member.** Re-read on every request: active, and this merchant's.
3. **The tenancy.** One function resolves it for both doors.
4. **The query.** Every query filters by that merchant.

**Read-only is structural.** A write method on a read route is refused before the router (`405` with `Allow: GET` from the signed layer), so a write mounted later cannot arrive unlogged. ADR-0008's per-record writes, each with an `audit_log` row, are designed and **not built**; so there is no `audit_log`.
