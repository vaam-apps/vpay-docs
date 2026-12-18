---
title: "Merchant API: what is mounted when"
description: Which surfaces a deployment mounts, and what is on record.
status: partial
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# What is mounted when

Part of [Surfaces and credentials](/api/surfaces).

`/v1/browser` is **not** a second way into `/v1`: it has its own route table, its own 404 fallback and CORS, and exactly one route that is not a `GET`.

- `/dash/v1` is mounted only on a deployment that configures a console or a staff sign-in.
- `/svc/v1` is mounted only with a `dashboard:` block.
- `/mcp/v1` is mounted only when `deployment.surfaces` names `mcp`.

No deployment running any of them is on record. The provider callback route is proven against WireMock and has never been called by MTN, Orange or Notch Pay.

## Where to read each

[Signed requests](/api/signed-requests), [Browser checkout](/checkout/browser), [Dashboard auth](/dashboard/authentication), [pairing a key](/dashboard/authentication-pairing#pairing-a-key), [MCP for agents](/api/mcp) and the [Reconciler](/payments/reconciler).
