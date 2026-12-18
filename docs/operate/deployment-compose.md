---
title: "Deployment: local and CI, compose"
description: The three compose files and what each adds.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# Local and CI: compose {#local-and-ci-compose}

Part of [Deployment](/operate/deployment). Compose is the only containerised shape that has run the whole stack. The two sandbox runs, MTN's and Notch Pay's, were made with the server and worker as host processes against a local Postgres, not with these files.

- **`compose.yml`** adds Postgres and the three WireMock rail stubs: MTN, Orange and Notch Pay.
- **`compose.e2e.yml`** adds `vpay-server`, `vpay-worker`, a WireMock webhook receiver, dashboard, checkout page and the demo shop.
- **`compose.demo.yml`** is the overlay `just demo`, `just test-e2e` and CI's `e2e` job run under.

Every rail and every webhook receiver in these stacks is a `wiremock/wiremock` container reached over HTTP. See the [demo runbook](/operate/runbooks-demo#demo).
