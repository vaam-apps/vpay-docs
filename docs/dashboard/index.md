---
title: The staff dashboard
description: What the merchant dashboard is, and what is built in this release.
status: partial
sources:
  - docs/flows/dashboard.md
  - docs/adr/0008-dashboard-scope.md
skills:
  - vpay-dashboard
  - vpay-frontend
---

# The staff dashboard

The dashboard is where a merchant's staff are meant to see what happened to that merchant's payments. Its founding decision is that it **observes and does not administer**: it reads records, never changes configuration, and never holds a merchant credential ([ADR-0008](vpay:docs/adr/0008-dashboard-scope.md), which stands; the OIDC session it assumed is superseded).

It has two halves, and in <Release /> they are in very different states:

- **`/dash/v1`, the backend surface**, serves this merchant's payments, refunds, webhook deliveries, customers and checkout sessions, read-only ([routes](/dashboard/routes)).
- **The dashboard application** **reads none of it.** It signs a staff member in and shows an account page ([the application](/dashboard/app)).

No deployment of either is on record. Agents load [vpay-dashboard](skill:vpay-dashboard).

- [The boundary](/dashboard/boundary), [request to row](/dashboard/boundary-chain), [`/dash/v1`](/dashboard/routes)
- [The application](/dashboard/app), [its rules](/dashboard/app-details), [VP-6b rules](/dashboard/vp6b-rules)
- [Limits](/dashboard/limits), [traps](/dashboard/traps), [staff sign-in](/dashboard/authentication)
- Status: [now](/dashboard/status), [the rest](/dashboard/status-more); [go deeper](/dashboard/deeper)
