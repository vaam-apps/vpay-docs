---
title: Decisions on surfaces and agents
description: ADRs 0022 and 0033, both Proposed.
status: partial
sources:
  - docs/adr/0012-rail-configuration-requirements-in-config.md
  - docs/adr/0022-surface-isolation-and-independent-scaling.md
  - docs/adr/0033-mcp-is-the-primary-agent-surface.md
skills:
  - vpay-conventions
---

# Decisions on surfaces and agents

Part of [Architecture decisions](/guide/decisions).

- [0022](vpay:docs/adr/0022-surface-isolation-and-independent-scaling.md) **Surface isolation and independent scaling.** **Proposed**, pending maintainer acceptance. One image and binary, with configuration choosing the surfaces a process serves. It would mean two server Deployments and a chart guard on the Postgres connection budget. Three decisions are left open.
- [0033](vpay:docs/adr/0033-mcp-is-the-primary-agent-surface.md) **MCP is the primary agent surface.** **Proposed**, first slice built. An MCP surface on the one image, for merchants and read-only staff, opt-in per deployment. Tools run `/v1`'s own code, with the tenant from the token and a mandatory idempotency key. Completeness is a gate.

0012 is [interim](/guide/decisions-port); see [vpay:ADR-0012](vpay:docs/adr/0012-rail-configuration-requirements-in-config.md).
