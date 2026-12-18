---
title: "MCP: what can go wrong"
description: The threats and gaps of the first MCP slice.
status: partial
sources:
  - docs/security/threat-models/mcp.md
skills:
  - vpay-merchant-api
---

# What can go wrong

Part of [MCP for agents](/api/mcp).

- **A prompt-injected agent asks to move money.** vpay cannot see the prompt. The controls are scope (give an agent a read-only client), the idempotency key and the events every write emits. An amount ceiling is undecided.
- **The OP is retired while MCP still needs it.** The merchant OP is the only authorization server this endpoint has. A plan to remove it would leave `/mcp/v1` unable to get a token; ADR-0033 leaves that to the maintainer.
- **A confirm through MCP has never settled.** It runs `/v1`'s confirm, which is proven against WireMock over `/v1`, but no MCP case drives one to `succeeded`.

The threat model, written before any of the code, is [security/threat-models/mcp.md](vpay:docs/security/threat-models/mcp.md).
