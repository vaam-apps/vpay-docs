---
title: "Dashboard: its rules, configuration and what was deleted"
description: One question a screen, the environment variables, and the screens that stay deleted.
status: partial
sources:
  - docs/status/frontend.md
  - frontends/apps/dashboard
skills:
  - vpay-dashboard
---

# Rules, configuration and what was deleted

Part of [The application today](/dashboard/app).

One screen asks one question, Continue stays disabled until the answer is valid, and every choice is a bottom sheet: a test fails on any dropdown, and another on any shadow. Every call to vpay has a five-second deadline, and a timeout is shown as an outage, never as "paired key". How the sign-in itself works is [Dashboard authentication](/dashboard/authentication).

**Configuration** is read once at start: `VPAY_DASH_API` (vpay's URL as this server reaches it), the three client values `VPAY_DASHBOARD_CLIENT_ID`, `VPAY_DASHBOARD_REDIRECT_URI` and `VPAY_DASHBOARD_SCOPE` (needed only where vpay serves `human_login`; missing, `/login` names them and offers no form), and optionally `VPAY_DASHBOARD_PUBLIC_ORIGIN` and `VPAY_DASHBOARD_SSO_ISSUER`.

**Deleted and staying deleted:** the BFF (`/api/dash/*`), `middleware.ts`, the Refine data and auth providers and the client-side reads. The components that drew the old screens (the payments table, filters, pager and detail, the procedure list view) survive with their tests and Storybook stories, and are rendered by no route.
