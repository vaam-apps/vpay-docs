---
title: "MCP: one tool call"
description: How an agent gets a token and what a tool call passes through.
status: partial
sources:
  - docs/flows/mcp.md
skills:
  - vpay-merchant-api
---

# One tool call

Part of [MCP for agents](/api/mcp).

![One MCP call: discover the authorization server, get a token for the MCP audience, call the tool, run the /v1 function](/images/api-mcp-call.svg){.diagram}

The token is the [bearer-token handshake](/api/authentication) with a different audience. RFC 8707's `resource=` parameter is honoured as the audience it names.

The token endpoint runs on a pod serving the `business` surface. A pod serving only `mcp` serves the discovery document and the JWKS but mints nothing.

What every call obeys: [the rules](/api/mcp-rules).
