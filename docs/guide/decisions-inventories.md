---
title: Decisions on privacy and security inventories
description: ADRs 0020 and 0034.
status: partial
sources:
  - docs/adr/0020-privacy-controls-and-evidence.md
  - docs/adr/0034-security-asset-and-control-evidence-inventory.md
skills:
  - vpay-conventions
---

# Decisions on privacy and security inventories

Part of [Architecture decisions](/guide/decisions).

- [0020](vpay:docs/adr/0020-privacy-controls-and-evidence.md) **Privacy controls share one inventory.** Accepted. One exhaustive, machine-readable inventory of processing surfaces, with one shared evidence architecture.
- [0034](vpay:docs/adr/0034-security-asset-and-control-evidence-inventory.md) **One inventory of assets and controls.** **Proposed.** `schemas/security-inventory.yaml` lists services, trust boundaries, state stores, secret classes, integrations and controls, each mapped to an ISO/IEC 27001:2022 Annex A control. A control is `implemented`, `partial` or `gap`; each gap names one tracker.

<Status s="partial" /> The inventory, its reference page and the gate `verify-security-inventory` (the sixteenth in `just verify`) are built. The gate checks that inventory and code agree, not that a control is adequate. It counts 15 controls and 7 gaps.
