---
title: The services the demo starts
description: Nine services from three compose files, all bound to 127.0.0.1.
status: partial
sources:
  - compose.yml
  - compose.e2e.yml
skills:
  - vpay-tooling
---

# The services the demo starts

Part of [the demo recipes](/guide/quickstart-demo). The demo stacks `compose.yml`, `compose.e2e.yml` and `compose.demo.yml`, and starts the nine services in the justfile's `demo_services`. Every published port is bound to `127.0.0.1`.

- **`vpay-server`** (`:8080`): Postgres; `submit` to the rail stubs
- **`vpay-worker` (`worker`)** (none): Postgres; status queries to the stubs; signed webhooks to `wiremock-webhook` and `vpay-shop`
- **`vpay-shop`** (`:3001`): `/v1`; Postgres
- **`vpay-checkout`** (`:3080`): `/v1/browser`
- **`dashboard`** (`:3000`): `/dash/v1`
- **`wiremock-orange`** (`:8082`): none
- **`wiremock-webhook`** (`:8083`): none
- **`wiremock-mtn`, `postgres`** (not published): none

`examples/merchant-demo` (`just demo-walk`) calls `/v1`.

`vpay-server` and `vpay-worker` are the same image, the worker being the `worker` subcommand. Both are `FROM scratch` with no shell, so they have no healthcheck. `demo-up` therefore polls `/healthz` from outside instead of trusting `--wait` alone.
