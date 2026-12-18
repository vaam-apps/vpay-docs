---
title: "Configuration: unresolved placeholders and reconcile"
description: Why an unset variable is fatal, and how the mirror tables follow the YAML.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# Boot rules: placeholders and reconcile

Part of [How a configuration is resolved at boot](/operate/configuration-boot).

**Unresolved placeholders are fatal, never empty.** vpay's resolver has no default syntax: a `${VAR}` naming an unset variable is `ConfigError::UnresolvedPlaceholder`, exit 78, in both modes. An empty subscription key would otherwise fail much later, at a first charge, looking like a rail outage. _Empty_ is a value, though: only _unset_ refuses to boot.

**Reconcile is the mirror, configuration is the authority.** After migrations, both modes make the `currencies` and `providers` tables match the YAML in one transaction under a Postgres advisory lock, so replicas booting together cannot interleave. A rail present in the file is upserted; a rail removed from it is set `enabled = false` rather than deleted, because a rail that has ever taken money must stay nameable. Capabilities (flow, refund support) come from the linked adapter, never from YAML ([the provider port](/rails/provider-port)).
