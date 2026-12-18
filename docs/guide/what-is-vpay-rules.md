---
title: Two rules the repository enforces
description: No test doubles in shipping processes, and never claim a feature is done when it is not.
status: built
sources:
  - docs/adr/0006-no-mocks-in-main-processes.md
  - docs/adr/0002-provider-port.md

skills:
  - vpay
---

# Two rules the repository enforces

Part of [who vpay is for](/guide/what-is-vpay-readers).

Two rules are wired into `just verify` and CI:

1. **No test doubles in shipping processes** ([ADR-0006](vpay:docs/adr/0006-no-mocks-in-main-processes.md)). No mock, fake or stub is reachable from `vpay-server` in any mode. A stub rail is a **WireMock host in configuration**, reached over HTTP as a real rail would be.
2. **Never claim a feature is done when it is not.** Unwritten code returns `ProviderError::NotImplemented`. Every such path is declared in `docs/status.md`, and `cargo xtask verify-status` fails in both directions if code and page disagree.

Rails stay behind the port: code outside an adapter crate that branches on a provider code, as in `if provider == "mtn_momo"`, is a defect ([Provider port](/rails/provider-port)).
