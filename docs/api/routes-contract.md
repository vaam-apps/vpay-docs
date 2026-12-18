---
title: "Merchant API: how the route table is kept"
description: The constant behind the /v1 route table, and its method rules.
status: built
sources:
  - docs/api/README.md
skills:
  - vpay-merchant-api
---

# How the route table is kept

Part of [Routes on /v1](/api/routes).

The table is the constant `vpay_api::V1_ROUTES`. A boundary test walks that constant rather than a list of its own, asserting every entry answers the coarse `401` to an unsigned request, so a route cannot be mounted without being covered.

The same 37 operations are the contract table in `vpay-wire` that a signature binds, and the rows of the [MCP parity table](/api/mcp-tools).

`POST` and `PATCH` are one handler on `/v1/invoices/{id}` and `/v1/invoice_items/{id}`. Stripe's API has no `PATCH`, so an existing client sends `POST`; `PATCH` sits beside it because a partial update is what the verb means.

There is no collection `GET` on `/v1/invoice_items`. An invoice's lines are read from the invoice.
