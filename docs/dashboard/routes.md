---
title: "Dashboard: what /dash/v1 serves"
description: The two payment reads and the five search procedures.
status: partial
sources:
  - docs/flows/dashboard.md
  - docs/status/verification/2026-10-30-vpa5c-dashboard-e2e.md
skills:
  - vpay-dashboard
---

# What `/dash/v1` serves {#what-dash-v1-serves}

Part of [The staff dashboard](/dashboard/).

- **`GET /dash/v1/payment_intents`**: the bound merchant's intents, newest first, cursor-paged; `?status=`, `?created_gte=`, `?created_lte=`. `?customer=` is a `400` naming `customer`.
- **`GET /dash/v1/payment_intents/{id}`**: one intent, with its charge, its refunds and its event timeline, as `object: "dashboard.payment_detail"`.
- **`POST /dash/v1/$procs/…`**: five CrateStack search procedures (payment intents, refunds, webhook deliveries, customers and checkout sessions), offset-paged with vpay's own `totalCount`.

The procedure transport has an allowlist of those five searches: CrateStack's generated router mounts every procedure in the schema, so the merchant write procedures that serve [MCP](/api/mcp) are a `404` here, ahead of the signed transport. The generated TypeScript client, `@vpay/dash-client`, still lists all of them; the application may import it for its types only.

The dashboard is not an SDK surface: the merchant SDKs speak `/v1`, and a `/dash/v1` method in one would be a merchant credential reaching for a staff surface.
