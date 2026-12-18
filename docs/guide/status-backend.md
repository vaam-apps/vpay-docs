---
title: Status of the backend and data layer
description: The routes, the signed transport, and the schema.
status: partial
sources:
  - docs/status/backend.md
skills:
  - vpay-docs-status
---

# Status of the backend and data layer

Part of [What works today](/guide/status).

**Backend** (`/v1`, `/dash/v1`, `/provider`, `/v1/browser`): <Status s="partial" />. Real routes, rows and adapters. Every rail call went to a stub until 2026-09-15, when the MTN push first reached MTN's real sandbox.

- Since v0.12.0 a confirm may name the payer's network (`mtn_wallet`, `orange_wallet`) and a scored router picks the rail. The formula is provisional: one configured weight per rail.
- Since <Release /> every `/v1` call and answer is a signed message. A bearer token is accepted beside it where `auth.methods` permits.
- `/dash/v1` takes a paired console key or a staff session.
- An opt-in merchant MCP endpoint serves nine tools, a first slice.

**Data layer** (sqlx, CrateStack, the schema): <Status s="partial" />. `schemas/vpay.cstack` compiles into `vpay-db`. Since v0.15.0 it also generates the dashboard's TypeScript client, which a gate keeps in step. Drift between migrations and models is counted, not closed. Detail: [status/cratestack.md](vpay:docs/status/cratestack.md).
