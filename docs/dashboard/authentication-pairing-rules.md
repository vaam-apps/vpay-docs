---
title: "Dashboard authentication: key lifetime and revocation"
description: No administrator by pairing, 30 days, and revocation on the next request.
status: partial
sources:
  - docs/flows/dashboard-auth.md
  - docs/adr/0018-cross-tenant-admin-reads.md
skills:
  - vpay-dashboard
---

# Key lifetime and revocation

Part of [Pairing a key](/dashboard/authentication-pairing).

**Pairing never creates or upgrades an administrator.** The request has no role field, and an already-linked administrator is refused with a `403`. An administrator is made only by `vpay-server staff add --admin` and keyed only by `staff pair-key`.

**A key lives exactly 30 days** from pairing, enforced by a `CHECK` as well as by the code, and is never extended: the console pairs again with a new key. A revoked or expired key is never registered again, because its row is never deleted. **Revocation takes effect on the next request**: `DELETE /svc/v1/console_keys/{thumbprint}` or `vpay-server staff revoke-key`, either of which may revoke an administrator's key. A lost browser profile is a revocation, not a reset.

`/svc/v1` is served on the business surface, the in-cluster origin vaam already dials, not on the management tier. **Not built:** vaam's half (its service key, the call, the admin phone's pairing screen), and the dashboard application's key generation, pairing request and request signing (VP-6b).
