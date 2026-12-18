---
title: "MCP: what every call obeys"
description: Tenancy, scope, idempotency, refusals and output shape of an MCP tool call.
status: partial
sources:
  - docs/flows/mcp.md
  - docs/security/threat-models/mcp.md
skills:
  - vpay-merchant-api
---

# What every call obeys

Part of [MCP for agents](/api/mcp).

- **The tenant comes from the token, never from the arguments.** No tool takes a merchant id, and another merchant's object is the same "not found" as one that does not exist.
- **A write needs `payments:write`.** A `payments:read` token is refused by the procedure's own policy before any body runs.
- **Every write takes a required `idempotency_key`.** It is claimed in vpay's per-merchant store against the tool name and a hash of the arguments. A replay returns the first answer; the same key with different arguments is `/v1`'s `idempotency_key_in_use`.
- **No new rule.** Validation, rails, events and the ledger are `/v1`'s. A tool can do nothing its route cannot.
- **A disabled client** is refused on its next call, as it is on `/v1`.

Refusals and output shape: [refusals and output](/api/mcp-output).
