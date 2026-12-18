---
title: Demo problems and fixes
description: What goes wrong starting the demo, and the fix for each.
status: built
sources:
  - docs/runbooks/demo.md
skills:
  - vpay-troubleshooting
---

# Demo problems and fixes

Part of [Run it locally](/guide/quickstart). More: [test and build problems](/guide/quickstart-problems-tests).

- **`port is already allocated`**: Another process holds a port. Move it with the matching `demo_*` variable.
- **A coarse `401` at step 1**: Another `demo-up` regenerated the shared keys, or `deployment.public_base_url` disagrees with the audience the client signs for.
- **Steps 2 and 3 say a token was accepted**: The overlay permits `machine_tokens`. `just gen-demo-keys` regenerates one that does not.
- **`/healthz` never answers in 120 s**: `demo-up` prints `docker compose ps` and the server log. Exit `78` means a config or CLI prerequisite is missing.
- **`vpay-shop` dies with `database "shop" does not exist`**: A `pgdata` volume older than the shop. `just demo-down` (deletes volumes), then `just demo`.
- **A confirm answers `rail 'mtn_momo' settles in EUR; this PaymentIntent is XAF`**: An old overlay. `just gen-demo-keys` regenerates it.
- **The dashboard's sign-in does not stick**: Reached by a name other than `localhost` over plain `http`; the `__Host-` cookie needs a secure context.
