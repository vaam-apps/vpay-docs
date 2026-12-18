---
title: Decisions on the port, configuration and surfaces
description: ADRs 0002, 0003, 0012, 0022 and 0033.
status: partial
sources:
  - docs/adr/0002-provider-port.md
  - docs/adr/0003-yaml-configuration.md
skills:
  - vpay-conventions
---

# Decisions on the port, configuration and surfaces

Part of [Architecture decisions](/guide/decisions).

- [0002](vpay:docs/adr/0002-provider-port.md) **Rails live behind a port.** Accepted. One `ProviderAdapter` trait. The core branches on capability values, never a provider code. Providers are table rows, not enum variants.
- [0003](vpay:docs/adr/0003-yaml-configuration.md) **Administration is YAML in git.** Accepted. Validated at boot; a failure exits before any traffic. The dashboard cannot change it.
- 0012 **Rail config keys in `vpay-config`.** Accepted, interim. `REQUIRED_RAIL_KEYS`, keyed by rail code, is the one sanctioned place outside an adapter that matches on a provider code. It stays until the port grows a `required_settings()`-style hook.

More: [surfaces and agents](/guide/decisions-surfaces).
