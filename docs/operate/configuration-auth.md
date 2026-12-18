---
title: "Configuration: which ways in"
description: The auth.methods list and what each method permits.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0037-authentication-methods-are-deployment-configuration.md
skills:
  - vpay-ops
---

# Which ways in: `auth:` {#which-ways-in-auth}

Part of [Configuration: credentials and boot rules](/operate/configuration-credentials). New in <Release />, an optional top-level `auth:` block lists the ways a deployment authenticates ([ADR-0037](vpay:docs/adr/0037-authentication-methods-are-deployment-configuration.md)):

```yaml
auth:
  methods: [keypair, machine_tokens, hmac_webhooks, human_login]
```

**Absent means all four**, and `config/application.yml` leaves it absent on purpose, because writing it would turn the file's shipped behaviour off. vaam's deployment writes `[keypair]` (plus `hmac_webhooks` until sealed webhooks).

- **`keypair`** permits signed `/v1` requests and sealed answers, and the console on `/dash/v1` and `/svc/v1`. Its blocks, refused when it is off: `merchant_clients[].cose_keys`, `dashboard`, `service_clients`.
- **`machine_tokens`** permits a bearer token on `/v1`, `/v1/oauth/token` and the MCP endpoint. Blocks: `merchant_clients[].jwks`, `grant_types`, `allowed_audiences`.
- **`hmac_webhooks`** permits merchant webhooks signed with a shared secret. Block: `merchant_clients[].webhooks`.
- **`human_login`** permits staff password, TOTP and single sign-on on `/dash/v1`. Blocks: `staff_auth` and `dashboard_client`, **both or neither**.
