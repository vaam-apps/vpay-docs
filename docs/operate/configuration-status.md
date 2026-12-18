---
title: "Configuration: status in this release"
description: The flag layer, loading, reconcile and the first guard rules.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# Status in this release {#status-in-this-release}

Part of [Configuration](/operate/configuration). More: [the rest](/operate/configuration-status-more).

- **CLI / env layer** <Status s="built" />: flag parsing, env resolution and precedence tested in `vpay-config`.
- **YAML load, overlay, `${VAR}` resolution, validation** <Status s="built" />: `Config::load` wired into both modes; exit 78 proven by subprocess tests.
- **Reconcile into `currencies` / `providers`** <Status s="built" />: advisory-locked, one transaction; proven against real Postgres.
- **Livemode guard rules** <Status s="partial" />: implemented and unit-tested; no livemode deployment has ever booted.
- **Config hash (detect replicas on different files)** <Status s="not-built" />: "Nothing records or compares one".
- **`providers[].callbacks.register` and its two boot refusals** <Status s="partial" />: parsed, defaulted per adapter and refused in unit and integration tests; the pass it drives has met a WireMock Notch Pay only.
- **Callback signing settings and their six boot refusals** <Status s="partial" />: each refusal tested in `boot.rs` in both modes and mutation-checked; the check they configure verified four real sandbox webhooks offline (2026-10-24), none through a running vpay.
