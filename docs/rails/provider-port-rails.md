---
title: "The provider port: stub rails and new rails"
description: Stub rails as configuration, the steps to add a rail, and what can go wrong at the provider port.
status: partial
sources:
  - docs/flows/provider-port.md
  - docs/adr/0002-provider-port.md
  - docs/adr/0006-no-mocks-in-main-processes.md
  - docs/flows/payment-lifecycle.md
  - docs/reference/rails.md
  - docs/runbooks/provider-error-rate.md
  - docs/flows/adapter-notchpay.md
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/adr/0032-a-rail-issued-reference-is-committed-before-the-prompt.md
  - docs/adr/0011-error-modelling.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/flows/reconciler.md
  - docs/status/verification/2026-10-23-webhook-signatures.md
  - docs/status/verification/2026-10-23-notchpay-defaults-and-wrong-network.md
  - docs/status/verification/2026-10-23-method-type-routing.md
  - docs/status/verification/2026-10-23-notchpay-sandbox-two-step-and-channels.md
skills:
  - vpay-provider-adapters
  - vpay-conventions
---

# The provider port: stub rails and new rails

Part of [The provider port](/rails/provider-port).

## Stub rails are configuration, not code

[ADR-0006](vpay:docs/adr/0006-no-mocks-in-main-processes.md) forbids any mock,
fake, stub or dummy reachable from a shipping binary. The ADR names
`vpay-server` and `vpay-worker-bin`; the two have been one binary,
`vpay-server`, with `serve` and `worker` modes, since 2026-09-07. A stub
rail is instead a **`wiremock/wiremock` host named in configuration** — the same
`providers[].host` mechanism a deployment uses to reach a real rail. Sandbox,
production and stub are three configuration profiles, not three code paths.
`cargo xtask verify-no-mocks` enforces this in CI. Code that is not written
returns `ProviderError::NotImplemented`; it never fabricates a success.

The cost is that local development needs Docker. The gain is that CI exercises
the binary that ships.

### The shared conformance suite

One suite, `backends/tests/conformance/tests/adapter_conformance.rs`, is
parameterised over every adapter. It starts a real `wiremock/wiremock` container
per rail and drives it over HTTP, using the mappings under
`backends/tests/conformance/wiremock/<rail>/mappings/` — the same directory the
compose stack mounts. **Adding a rail means making this suite pass, not writing
a new one.** Its cases cover, among others, that a duplicate submit reports
`Submitted`, that "not found" is never on its own a failure, that an unreachable
rail is a transport error and never a decline, that bad credentials are never
reported as a payer problem, and that a callback round-trips to identifiers
only.

::: danger What the suite cannot prove
Every conformance case talks to WireMock. A mapping faithful to vpay's own
reading of a rail — but not to the rail — passes. The 401-after-a-good-token
re-mint path has no mapping and is unproven on both rails.
:::

## Adding a rail

1. Answer the preconditions for the flow shape **during commercial
   negotiation**. A push rail must let you supply your own idempotent reference
   _and_ query final status by it indefinitely, because the payer's phone buzzes
   before you learn whether your request succeeded. A push rail that issues its
   own reference instead qualifies only if the call that issues it prompts
   nobody, so the reference can be committed before the call that does
   (`PrepareThenSubmit`); one that issues it only in the answer to the prompt
   does not qualify. A redirect rail must let you persist the submit response
   before the payer can act, and query status by what you hold afterwards.
2. Add a `providers[]` entry to the deployment's YAML — the `providers` table is
   reconciled from configuration at boot. No schema migration.
3. Write `backends/crates/vpay-adapter-<rail>/` implementing the trait, with a
   mapping into the [failure taxonomy](/payments/failures).
4. Add WireMock mappings and make the shared conformance suite pass unchanged.
5. Document the rail's quirks in a flow doc.

**Nothing in the core changes.** If a step reads "and also patch the
reconciler", the port leaked.

## What can go wrong

- **A rising rail-call failure rate.** `vpay_provider_requests_total` is
  labelled by `error_kind`, and which kind dominates decides what is wrong:
  `provider_unavailable` is transport, `charge_declined` is ordinary rail
  decisions, `provider_error` is a rail string the adapter's table does not know
  (mapping drift) or an answer the adapter refused to act on, `misconfigured` is
  our YAML or credentials, and `charge_needs_reconciliation` (since v0.11.0) is
  one charge that only a person can settle, not a rail's error rate. The alert and its threshold are provisional and have
  never been evaluated against real series — see the
  [provider error-rate runbook](vpay:docs/runbooks/provider-error-rate.md) and
  [Runbooks](/operate/runbooks). In the `provider_requests` rows the worker
  writes, a status read the adapter refused is recorded as answered
  (`status_code` 0, `error_kind` `provider_error`), because the rail did answer
  it; a refused `submit` is deliberately left unanswered (`status_code` null),
  because the charge's fate is then unknown.
- **An answer only a person can settle** is its own error since v0.11.0,
  `ProviderError::NeedsReconciliation`, the port's seventh variant
  ([ADR-0011](vpay:docs/adr/0011-error-modelling.md)'s 2026-10-23 amendment). It
  is a `Rail` error with the code `charge_needs_reconciliation` and severity
  `error`, and the worker escalates the charge to `unresolved` on the first one
  ([reconciler](/payments/reconciler)). `notchpay` raises it for a `complete`
  whose sum is not the charge's, for a duplicate whose payer may have been
  prompted and for a charge with no `trx.…`; `orange_money` for a charge with no
  `pay_token`. `Malformed` keeps the other meaning, an answer the adapter could
  not read, and stays on the poll ladder.
- **Widening a mapping to swallow an unknown string** is worse than an honest
  `provider_error`, because it tells a merchant something false about whether to
  retry.
