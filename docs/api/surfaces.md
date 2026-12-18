---
title: "Merchant API: surfaces and credentials"
description: The HTTP surfaces vpay exposes, who calls each, and the credential each takes.
status: partial
sources:
  - docs/api/README.md
  - docs/flows/merchant-auth/resource-contract.md
skills:
  - vpay-merchant-api
---

# Surfaces and credentials

Part of [Merchant API](/api/).

vpay exposes three authenticated HTTP surfaces (five where a deployment turns on the console's pairing route and the MCP endpoint) and one public callback path. They are kept apart on purpose. The API reference calls conflating any of them a security bug.

<!-- prettier-ignore -->
| Surface | Caller | Credential |
| --- | --- | --- |
| `/v1` | the merchant's backend | a signed message; a bearer token too where `auth.methods` permits it |
| `/v1/browser` | the payer's browser | publishable key + the `client_secret` of the intent or session |
| `/dash/v1` | a staff member | a signed message under a paired console key; a staff session token where `human_login` is served |
| `/svc/v1` | a registered service (vaam) | a signed message under a `service_clients` key with a capability |
| `/mcp/v1` | a merchant's AI agent | a bearer token whose audience is the MCP endpoint; opt-in |
| `/provider/{code}/callback` | a rail | none: a callback only pulls a status query forward, never changes state |
