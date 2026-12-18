---
title: "Dashboard authentication: one signed request"
description: What the resolver re-reads, and the answer for each failure.
status: partial
sources:
  - docs/flows/dashboard-auth.md
skills:
  - vpay-dashboard
---

# One signed request {#one-signed-request}

Part of [The console key](/dashboard/authentication-key). The resolver reads `console_keys` on every request and caches nothing. After the signature verifies, it re-reads the key and the member: a disabled member, or one who belongs to another merchant than the dashboard's, is a sealed `403`. A database that cannot answer is a `500`, never a miss.

| Cause                                                                                | Answer                                      |
| ------------------------------------------------------------------------------------ | ------------------------------------------- |
| no signature, unknown, revoked or expired key, bad signature, wrong audience, replay | the coarse `401`, unsigned, identical bytes |
| a write method on a read-only route                                                  | `405` with `Allow: GET`, before the router  |
| a verified key whose member is disabled, gone, or of another merchant                | sealed `403`, one answer for the three      |
| an administrator naming a merchant this deployment does not serve                    | sealed `400` naming `merchant_id`           |
