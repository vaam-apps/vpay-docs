---
title: Decisions on TLS and replay
description: ADRs 0005 and 0028.
status: built
sources:
  - docs/adr/0005-rustls-only.md
  - docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md
skills:
  - vpay-conventions
---

# Decisions on TLS and replay

Part of [Architecture decisions](/guide/decisions).

- [0005](vpay:docs/adr/0005-rustls-only.md) **rustls everywhere.** Accepted. `deny.toml` bans `openssl`, `openssl-sys` and `native-tls`. TLS verification is never disabled, even against stubs.
- [0028](vpay:docs/adr/0028-a-spent-jti-outlives-the-validators-leeway.md) **A spent `jti` outlives the leeway.** Accepted. The sweep keeps a spent assertion `jti` five minutes past its `exp`, by the database's clock, so an assertion inside the validator's 60-second leeway cannot be replayed.

See also [inventories](/guide/decisions-inventories).
