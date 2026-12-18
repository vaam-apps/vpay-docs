---
title: "MCP: status in this release"
description: What of the MCP endpoint is partial, unproven or not built.
status: partial
sources:
  - docs/flows/mcp.md
  - docs/status/verification/2026-10-26-mcp-step-3.md
skills:
  - vpay-merchant-api
---

# Status in this release

Part of [MCP for agents](/api/mcp).

<!-- prettier-ignore -->
| Part | Status | Evidence |
| --- | --- | --- |
| The merchant endpoint and its nine tools | <Status s="partial" /> | `mcp_merchant.rs` on a real Postgres, router and OP |
| A confirm that a rail settles, through MCP | <Status s="unproven" /> | no MCP case reaches `succeeded` |
| A real MCP client | <Status s="unproven" /> | the suite speaks JSON-RPC directly; no agent host has called it |
| Tools for the other 28 `/v1` routes | <Status s="not-built" /> | dated gaps in the parity table |
| MCP resources | <Status s="not-built" /> | ADR-0033 D5's measurement has not been made |
| A staff endpoint (`mcp_staff`) | <Status s="not-built" /> | waits for an upstream CrateStack audience feature |
| A chart workload, or any pod running it | <Status s="not-built" /> | ADR-0033 step 6 |

## What `mcp_merchant.rs` covers

Tenancy, scope, both audience directions, the `401` challenge, a foreign `Origin`, idempotency, outputs equal to the reshaped `/v1` objects, and an absent `surfaces` key mounting nothing.

The full record is [mcp.md § Status](vpay:docs/flows/mcp.md#status).

## Go deeper

- [MCP: the merchant agent surface](vpay:docs/flows/mcp.md)
- [Step 3, measured](vpay:docs/status/verification/2026-10-26-mcp-step-3.md)
