---
title: Install and start the dev dependencies
description: just install and just up, and what the stack holds.
status: built
sources:
  - compose.yml
skills:
  - vpay-tooling
---

# Install and start the dev dependencies

Part of [Run it locally](/guide/quickstart).

```bash
just install          # toolchains + pnpm deps
just up               # Postgres + a WireMock host per rail
```

`just up` runs `compose.yml` alone:

- Postgres on `:5432`
- `wiremock-mtn` on `:8081`
- `wiremock-orange` on `:8082`
- since v0.9.0, `wiremock-notchpay`, with no host port.

That is enough to [run the binaries directly](/guide/quickstart-binaries). No vpay process talks to `wiremock-notchpay` unless you uncomment the `notchpay` block in `config/application.yml`, and the demo does not start it. It answers in the shape Notch Pay's sandbox answered. Notch Pay's sandbox was never called from this stack.

`just down` removes those containers and their volume. `just` with no argument lists every task.
