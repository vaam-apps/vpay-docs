---
title: "MCP: the nine tools"
description: The nine tools and the /v1 route each runs.
status: partial
sources:
  - docs/api/mcp-parity.md
  - docs/status/verification/2026-10-26-mcp-step-3.md
skills:
  - vpay-merchant-api
---

# The nine tools

Part of [MCP for agents](/api/mcp).

<!-- prettier-ignore -->
| Tool | `/v1` route it runs |
| --- | --- |
| `create_payment_intent`, `retrieve_payment_intent`, `confirm_payment_intent`, `cancel_payment_intent` | `POST /v1/payment_intents`, `GET {id}`, `POST {id}/confirm`, `POST {id}/cancel` |
| `search_payment_intents` | `GET /v1/payment_intents` |
| `create_refund`, `retrieve_refund`, `cancel_refund` | `POST /v1/refunds`, `GET /v1/refunds/{id}`, `POST {id}/cancel` |
| `search_refunds` | `GET /v1/refunds` |

Every other `/v1` route is a **dated gap** in vpay's [MCP parity table](vpay:docs/api/mcp-parity.md).

`verify-mcp-parity`, the seventeenth gate of `just verify`, fails the build if a `/v1` route has no row there or a tool is named by none.

It does not check that a tool behaves like its route. The integration suite does that for the nine.
