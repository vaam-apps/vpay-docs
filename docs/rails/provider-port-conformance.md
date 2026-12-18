---
title: The shared conformance suite
description: One suite over every adapter, against WireMock containers.
status: partial
sources:
  - docs/adr/0002-provider-port.md
skills:
  - vpay-provider-adapters
---

# The shared conformance suite

Part of [Stub rails](/rails/provider-port-rails). One suite, `backends/tests/conformance/tests/adapter_conformance.rs`, is parameterised over every adapter. It starts a real `wiremock/wiremock` container per rail and drives it over HTTP, using the mappings under `backends/tests/conformance/wiremock/<rail>/mappings/`, the same directory the compose stack mounts. **Adding a rail means making this suite pass, not writing a new one.**

Its cases cover, among others: a duplicate submit reports `Submitted`; "not found" is never on its own a failure; an unreachable rail is a transport error, never a decline; bad credentials are never reported as a payer problem; a callback round-trips to identifiers only.

::: danger What the suite cannot prove
Every case talks to WireMock. A mapping faithful to vpay's own reading of a rail, but not to the rail, passes. The 401-after-a-good-token re-mint path has no mapping and is unproven on both rails.
:::
