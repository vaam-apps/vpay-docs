---
title: "MCP for agents"
description: The merchant MCP endpoint at /mcp/v1, and how much of ADR-0033 is a first slice.
status: partial
sources:
  - docs/flows/mcp.md
  - docs/adr/0033-mcp-is-the-primary-agent-surface.md
skills:
  - vpay-merchant-api
---

# MCP for agents

<Release /> carries the **first slice** of a merchant endpoint for the Model Context Protocol: `POST /mcp/v1`, MCP revision `2026-07-28` over Streamable HTTP. A merchant's AI agent can create, read, confirm and cancel payments and refunds as tools rather than as REST calls.

Nine tools exist. The other 28 `/v1` routes have none yet, there are no MCP resources, there is no staff endpoint, nothing in the Helm chart or compose turns it on, and no pod has run it.

The decision behind it, [ADR-0033](vpay:docs/adr/0033-mcp-is-the-primary-agent-surface.md), is still **Proposed**. The maintainer gave its direction (one image, both merchants and staff, reads and money-moving writes) and it is being built step by step.

Agents working on it should load [vpay-merchant-api](skill:vpay-merchant-api).

Start with [turning it on](/api/mcp-enable).
