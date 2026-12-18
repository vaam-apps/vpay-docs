---
title: "MCP: turning it on"
description: "The endpoint is opt-in twice: the deployment and the merchant."
status: partial
sources:
  - docs/flows/mcp.md
skills:
  - vpay-merchant-api
---

# Turning it on

Part of [MCP for agents](/api/mcp).

The endpoint is opt-in twice, and off unless both happen.

1. **The deployment.** `deployment.surfaces` must name `mcp`. An absent `surfaces` key never mounts it. The endpoint is then `{public_base_url}/mcp/v1`, and that URL is also the token audience. Boot refuses `mcp` unless `auth.methods` permits `machine_tokens` (`McpNeedsMachineTokens`), because the endpoint takes bearer tokens only.
2. **The merchant.** Its `merchant_clients[]` entry lists that URL in `allowed_audiences`. The OP mints an MCP token only for a client that did.

There is no `mcp:` configuration block. The resource identifier, the one allowed browser origin and the authorization server are all derived from what the deployment already says about itself.
