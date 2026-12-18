---
title: "Runbooks: demo"
description: Bringing vpay up from nothing on one machine.
status: partial
sources:
  - docs/runbooks/demo.md
  - docs/runbooks/demo/what-it-proves.md
skills:
  - vpay-ops
---

# Demo {#demo}

Part of [Runbooks: running it yourself](/operate/runbooks-self-hosted). More: [the demo, continued](/operate/runbooks-demo-more).

**When:** bringing vpay up from nothing on one machine and walking payments through both rails.

- `just demo` generates throwaway keys (since <Release /> also vpay's two response keys and each merchant's Ed25519 signing key), builds the images, and boots nine services: Postgres, three WireMock hosts (MTN, Orange, the webhook receiver), the server, the worker, vpay's checkout page, the demo shop and the dashboard. Then it runs `examples/merchant-demo`: six payments, every outcome each rail documents, each walked to its signed webhook.
- `just demo-down` removes containers **and** volumes.

_What it does not prove:_ anything about MTN or Orange: both rails are WireMock. No money moved. [docs/runbooks/demo.md](vpay:docs/runbooks/demo.md) · [what it proves](vpay:docs/runbooks/demo/what-it-proves.md) · see also [Quickstart](/guide/quickstart)
