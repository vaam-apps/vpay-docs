---
title: The demo recipes
description: The commands behind just demo, and what the key generator writes.
status: partial
sources:
  - docs/runbooks/demo.md
  - compose.demo.yml
skills:
  - vpay-tooling
---

# The demo recipes

Part of [Run it locally](/guide/quickstart).

```bash
just demo-down          # start from nothing; safe when nothing is running
just demo               # keys + up --wait + the walkthrough
just demo-down          # containers AND volumes
```

- **`just demo-up`**: Runs `gen-demo-keys`, `docker compose up -d --build --wait`, then polls `/healthz`
- **`just demo-walk`**: Runs `examples/merchant-demo` against a stack that is up; fresh intents each run
- **`just demo-status`**: Shows what runs, under which project, on which ports
- **`just demo-down`**: Stops the stack and deletes its volumes
- **`just demo-staff`**: Creates a dashboard staff member; the one-time password goes to `.e2e/<demo_project>/staff-password.txt`

`gen-demo-keys` writes throwaway keys to `.e2e/`, which git ignores: two Ed25519 response keys (`gen-envelope-keys`), an Ed25519 signing seed per demo merchant, the RS256 key the OAuth provider still loads, and the staff sign-in's pepper and TOTP key. Its `demo` profile overlay registers each merchant's **public** key under `cose_keys` and sets `auth.methods: [keypair, hmac_webhooks, human_login]`: signed requests, signed webhooks and staff sign-in, no merchant bearer token.

More: [the services it starts](/guide/quickstart-services).
