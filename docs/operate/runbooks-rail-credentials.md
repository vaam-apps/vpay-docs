---
title: "Runbooks: rotate rail credentials"
description: An MTN, Orange or Notch Pay credential, or revoking a merchant.
status: partial
sources:
  - docs/runbooks/README.md
  - docs/runbooks/rotate-rail-credentials.md
skills:
  - vpay-ops
---

# Rotate rail credentials {#rotate-rail-credentials}

Part of [Runbooks](/operate/runbooks). **When:** rotating an MTN, Orange or Notch Pay credential, or revoking a merchant client.

- A rail credential is a `${VAR}` from one Secret: replace the whole Secret (a dropped key is an unresolved placeholder, exit 78) and restart **both** workloads.
- Notch Pay's `public_key` and `private_key` are mandatory only once its commented-out block is enabled. Treat `public_key` as a secret too: it can read and initiate payments on the account.
- A bad credential shows up as `error_kind = 'misconfigured'` from the moment you restarted; it reads like a rail outage.
- vpay holds no merchant secret. Revoking a merchant is an insert into `disabled_clients`, effective on its next request: a signed call's key resolves to nothing, and since <Release /> a bearer token on `/v1` is checked against the same table, so a token already issued stops working too.

_Evidence:_ no `kubectl` step has been run, and no credential rotation has been observed. The MTN sandbox tests of 2026-09-15 used real sandbox credentials, but they do not exercise this procedure. [docs/runbooks/rotate-rail-credentials.md](vpay:docs/runbooks/rotate-rail-credentials.md) · background: [Configuration](/operate/configuration-rail-credentials#rail-credentials)
