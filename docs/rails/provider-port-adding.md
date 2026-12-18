---
title: Adding a rail
description: Five steps, none of which changes the core.
status: built
sources:
  - docs/flows/provider-port.md
skills:
  - vpay-provider-adapters
---

# Adding a rail

Part of [The provider port](/rails/provider-port).

1. Answer the preconditions for the flow shape **during commercial negotiation**. A push rail must let you supply your own idempotent reference _and_ query final status by it indefinitely, because the payer's phone buzzes before you learn whether the request succeeded. A push rail that issues its own reference qualifies only if the call issuing it prompts nobody, so it can be committed before the call that does (`PrepareThenSubmit`). One that issues it only in the answer to the prompt does not qualify. A redirect rail must let you persist the submit response before the payer can act, and query status by what you hold afterwards.
2. Add a `providers[]` entry to the deployment's YAML. The `providers` table is reconciled from configuration at boot. No schema migration.
3. Write `backends/crates/vpay-adapter-<rail>/` implementing the trait, with a mapping into the [failure taxonomy](/payments/failures).
4. Add WireMock mappings and make the shared conformance suite pass unchanged.
5. Document the rail's quirks in a flow doc.

**Nothing in the core changes.** If a step reads "and also patch the reconciler", the port leaked.
