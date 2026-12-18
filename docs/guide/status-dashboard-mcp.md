---
title: Status of the dashboard and the MCP endpoint
description: What the dashboard application and the merchant MCP endpoint do today.
status: partial
sources:
  - docs/status/frontend.md
skills:
  - vpay-docs-status
---

# Status of the dashboard and the MCP endpoint

Part of [What partial means](/guide/status-partial).

- **The dashboard.** In <Release /> the application signs a staff member in with a password and TOTP, against the local stack, where vpay serves `human_login`, and shows an account page. **It no longer shows any payment**: the Overview, the payments pages and the four lists were deleted when `/dash/v1` became a signed surface, and are not rebuilt. `/dash/v1` itself still serves one merchant's records to a client signing with a paired console key. It has no write routes. Single sign-on through an OpenID Connect provider is built, and no browser has completed it ([staff sign-in](/dashboard/authentication)). No deployment of the dashboard is on record.
- **The merchant MCP endpoint.** Nine tools over `/v1`'s own code, opt-in per deployment and per merchant. 28 routes have no tool, no real MCP client has called it, and no pod has run it ([MCP for agents](/api/mcp)).
