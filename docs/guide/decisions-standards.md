---
title: Decisions on engineering standards
description: ADRs 0001, 0006, 0007, 0011 and 0016, all Accepted.
status: built
sources:
  - docs/adr/0001-record-architecture-decisions.md
  - docs/adr/0006-no-mocks-in-main-processes.md
  - docs/adr/0007-lint-policy.md
  - docs/adr/0011-error-modelling.md
  - docs/adr/0016-engineering-standards.md
skills:
  - vpay-conventions
---

# Decisions on engineering standards

Part of [Architecture decisions](/guide/decisions).

- [0001](vpay:docs/adr/0001-record-architecture-decisions.md) Every significant decision is a numbered ADR; an accepted one is immutable.
- [0006](vpay:docs/adr/0006-no-mocks-in-main-processes.md) No mock, fake or stub is reachable from a shipping binary. A stub rail is a WireMock host. `cargo xtask verify-no-mocks` enforces it.
- [0007](vpay:docs/adr/0007-lint-policy.md) A panic in a payment path is a defect. `unwrap`, `expect`, `panic`, `todo`, `unimplemented` and float arithmetic are denied, `unsafe` forbidden. Tests are exempt.
- [0011](vpay:docs/adr/0011-error-modelling.md) Errors are typed at the leaves, composed per layer, classified once through `Classify`. `anyhow` only at a binary's edge. The 2026-10-23 amendment adds `NeedsReconciliation`, a rail answer only a person can resolve, escalated to `unresolved` at once, not retried for 24 hours.
- [0016](vpay:docs/adr/0016-engineering-standards.md) Six standards: errors, adapters, serde `snake_case`, SOLID/DRY, repositories as traits, compiled doctests with externalised docs. Three are machine-checked.
