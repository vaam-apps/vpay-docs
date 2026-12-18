---
title: Run it locally
description: Bring vpay up on one machine with one command, against stub rails.
status: partial
sources:
  - README.md
  - justfile
skills:
  - vpay-tooling
  - vpay-troubleshooting
---

# Run it locally

`just demo` starts vpay from nothing and walks six payments through it. It covers both rails and every outcome each documents. The worker settles each payment and a signed webhook confirms it. Every rail in the demo is a WireMock container.

::: warning A green demo is not a payment
A `succeeded` means `vpay-worker` asked a stub and the stub answered `SUCCESSFUL`. No money moved and no real MTN or Orange endpoint was called. It is no evidence for live use.
:::

## Prerequisites

- **Docker** with Compose **v2.24 or later**; the demo overlay uses `!reset`.
- The Rust toolchain `rust-toolchain.toml` pins.
- `just`, `jq`, `curl` and `openssl` on your `PATH`. Each recipe names any it lacks.
- `pnpm` only for the web packages. `.nvmrc` pins Node `24.21.0` and `engine-strict=true` makes `pnpm install` **fail** on older Node. It was `22.23.2` until <Release />, which added a dashboard dependency needing Node 24.

Pages: [install](/guide/quickstart-install), [the demo](/guide/quickstart-demo), [walkthrough](/guide/quickstart-walkthrough), [problems](/guide/quickstart-problems), [binaries](/guide/quickstart-binaries), [tests](/guide/quickstart-tests), [status](/guide/quickstart-status).
