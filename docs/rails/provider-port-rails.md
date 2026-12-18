---
title: "Stub rails and new rails"
description: A stub rail is configuration, not code.
status: built
sources:
  - docs/adr/0006-no-mocks-in-main-processes.md
skills:
  - vpay-provider-adapters
---

# Stub rails are configuration, not code

Part of [The provider port](/rails/provider-port). [ADR-0006](vpay:docs/adr/0006-no-mocks-in-main-processes.md) forbids any mock, fake, stub or dummy reachable from a shipping binary. It names `vpay-server` and `vpay-worker-bin`; the two have been one binary, `vpay-server`, with `serve` and `worker` modes, since 2026-09-07.

A stub rail is a **`wiremock/wiremock` host named in configuration**, the same `providers[].host` mechanism a deployment uses to reach a real rail. Sandbox, production and stub are three configuration profiles, not three code paths. `cargo xtask verify-no-mocks` enforces this in CI. Code not yet written returns `ProviderError::NotImplemented`; it never fabricates a success.

The cost is that local development needs Docker. The gain is that CI exercises the binary that ships.

More: [the conformance suite](/rails/provider-port-conformance).
