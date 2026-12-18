---
title: "MCP: refusals and output"
description: How an MCP tool call is refused, and the shape of its output.
status: partial
sources:
  - docs/flows/mcp.md
  - docs/security/threat-models/mcp.md
skills:
  - vpay-merchant-api
---

# Refusals and output

Part of [What every call obeys](/api/mcp-rules).

- **A refusal** is an `isError` result whose text is `{code, message}`, where `message` begins with `/v1`'s own `error.code`.
- A token for the wrong audience is a `401` with a challenge naming the metadata document. A `vpay:v1` token is refused here, and an MCP token is refused on `/v1`.
- **The output** is `/v1`'s object with `metadata` as a list of `{key, value}`, `next_action.type` renamed `kind` and `payment_method_details.type` renamed `method_type`.

The dashboard's procedure transport serves none of this: `/dash/v1/$procs` allows only its five searches and answers the merchant procedures with a `404`.
