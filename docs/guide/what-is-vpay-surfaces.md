---
title: The surfaces vpay serves
description: Who calls each route group and what works today.
status: partial
sources:
  - docs/rfc/0014-verifying-rail-callbacks.md

skills:
  - vpay
---

# The surfaces vpay serves

Part of [the shape of the system](/guide/what-is-vpay-system).

- **`/v1`** (A merchant's server, signing every call; a bearer token too where `auth.methods` permits): Payment intents, checkout sessions, customers, invoices, events, refunds, account holders
- **`/v1/browser`** (A payer's page, with a publishable key and the intent's `client_secret`): Built, and walked by a real browser against stub rails
- **`POST /provider/{code}/callback`** (A rail (callbacks are hints only)): Proven against WireMock. **No rail has ever called it.**
- **`/dash/v1`** (A client signing with a paired console key, or a staff session where `human_login` is served): Read routes and staff sign-in. None of ADR-0008's writes is built, and the dashboard app reads none of the read routes yet
- **`/mcp/v1`** (A merchant's AI agent, with a bearer token): Opt-in, nine tools. See [MCP for agents](/api/mcp)
