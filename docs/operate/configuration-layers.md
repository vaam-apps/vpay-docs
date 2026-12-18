---
title: "Configuration: two layers, flags then the file"
description: The CLI flags and their defaults.
status: partial
sources:
  - docs/flows/configuration.md
skills:
  - vpay-ops
---

# Two layers: flags, then the file {#two-layers-flags-then-the-file}

Part of [Configuration](/operate/configuration). `vpay-server` in `serve` mode and as `vpay-server worker` first parse a small CLI in which every flag also resolves from an environment variable, an explicit flag beating its variable. The two modes share one flag definition, so they cannot drift.

- `--bind` (serve only): `VPAY_BIND`, default `0.0.0.0:8080`
- `--database-url`: `DATABASE_URL`, no default
- `--profile`: `VPAY_PROFILE`, default `sandbox`
- `--config`: `VPAY_CONFIG`, no default
- `--observability-bind`: `VPAY_OBSERVABILITY_BIND`, default `0.0.0.0:9090`
- `--oauth-signing-key-file` (serve only): `VPAY_OAUTH_SIGNING_KEY_FILE`, no default
- `--envelope-signing-key-file` (serve only): `VPAY_ENVELOPE_SIGNING_KEY_FILE`, no default
- `--envelope-signing-key-next-file` (serve only): `VPAY_ENVELOPE_SIGNING_KEY_NEXT_FILE`, no default
- `--log-filter`: `RUST_LOG`, default `info`
- `--log-format` (`json` or `text`): `VPAY_LOG_FORMAT`, default `json`
- `--shutdown-grace-seconds`: `VPAY_SHUTDOWN_GRACE_SECONDS`, default `25`
- `--worker-concurrency` (worker only): `VPAY_WORKER_CONCURRENCY`, default `4`

`cargo run -p vpay-server -- --help` beats this list if they disagree. Everything else (rails, merchants, the ways in, checkout, the console) is in the YAML file `--config` names.
