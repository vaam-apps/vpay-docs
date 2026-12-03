---
title: Run the binaries and the tests
description: How to run vpay's binaries directly, and how to run its tests.
status: partial
sources:
  - README.md
  - docs/runbooks/demo.md
  - docs/runbooks/demo/what-it-proves.md
  - docs/runbooks/demo/dashboard-sign-in.md
  - examples/README.md
  - compose.yml
  - compose.e2e.yml
  - compose.demo.yml
  - justfile
  - docs/status/verification/2026-10-21-notchpay-step5.md
skills:
  - vpay-tooling
  - vpay-troubleshooting
---

# Run the binaries and the tests

Part of [Run it locally](/guide/quickstart).

## Running the binaries directly

Both modes use a `clap` CLI in which every option can also come from an
environment variable. An explicit flag wins over its variable. `--help` shows
the flag set that is actually live:

```bash
cargo run -p vpay-server -- --help
cargo run -p vpay-server -- worker --help
```

The server needs three keys before it will start: an RS256 key for its OAuth
provider, and the two Ed25519 response keys the signed `/v1` seals every answer
with (the one it uses now, and the next). Generate them offline:

```bash
cargo xtask gen-signing-key --out ./secrets   # writes ./secrets/oauth-signing-key.pem
cargo xtask gen-envelope-key --out ./secrets --name envelope-signing-key        # .seed and .pub
cargo xtask gen-envelope-key --out ./secrets --name envelope-signing-key-next
```

The `.pub` files are what every merchant pins; a merchant's own signing key is
another pair, registered in YAML as `cose_keys`.

The rail credentials in `config/application.yml` are `${VAR}` placeholders, and
an unresolved placeholder is a fatal startup error. So every one of them must be
**set**, even if some are empty:

```bash
export MTN_SUBSCRIPTION_KEY=dev MTN_API_KEY=dev \
       MTN_API_USER=11111111-2222-3333-4444-555555555555 \
       MTN_DISBURSEMENT_SUBSCRIPTION_KEY= MTN_DISBURSEMENT_API_KEY= \
       MTN_DISBURSEMENT_API_USER= \
       ORANGE_MERCHANT_KEY=dev ORANGE_CLIENT_ID=dev ORANGE_CLIENT_SECRET=dev

# flags win over env vars
cargo run -p vpay-server -- \
  --config config/application.yml \
  --database-url postgres://vpay:vpay@localhost:5432/vpay \
  --oauth-signing-key-file ./secrets/oauth-signing-key.pem \
  --envelope-signing-key-file ./secrets/envelope-signing-key.seed \
  --envelope-signing-key-next-file ./secrets/envelope-signing-key-next.seed \
  --bind 127.0.0.1:8080 --log-format text
```

The three Disbursements variables are empty on purpose. No real MTN
Disbursements credential exists in the project, so a refund answers
`ProviderError::Config`, which names the blank variable.

| Flag                                                              | Env var                                                                 | Required by                                          |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------- |
| `--config`                                                        | `VPAY_CONFIG`                                                           | every mode                                           |
| `--database-url`                                                  | `DATABASE_URL`                                                          | every mode                                           |
| `--oauth-signing-key-file`                                        | `VPAY_OAUTH_SIGNING_KEY_FILE`                                           | serve only (the worker does not accept it)           |
| `--envelope-signing-key-file`, `--envelope-signing-key-next-file` | `VPAY_ENVELOPE_SIGNING_KEY_FILE`, `VPAY_ENVELOPE_SIGNING_KEY_NEXT_FILE` | serve only, wherever `/v1` or the console is mounted |
| `--bind`                                                          | `VPAY_BIND`                                                             | —                                                    |
| `--log-format`                                                    | `VPAY_LOG_FORMAT`                                                       | —                                                    |
| `--observability-bind`                                            | `VPAY_OBSERVABILITY_BIND`                                               | — (default `0.0.0.0:9090`: `/livez`, `/metrics`)     |

If a required option is missing, the process exits with code **`78`**
(`EX_CONFIG`) before it binds the port. This is true in both modes. Both modes
call a rail. The server calls one when a merchant confirms, and the worker calls
one when it polls. Whether that rail is MTN, Orange or a WireMock stub is a line
in the YAML.

## Tests

| Command         | Needs                                           | Runs                                                                                                                             |
| --------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `just verify`   | Rust, and the pinned `cratestack` CLI on `PATH` | The repository's self-check gates, plus one advisory report                                                                      |
| `just test`     | **Docker**, and Node                            | `cargo nextest`, doctests and `pnpm -r test`. The Postgres suites use testcontainers and **fail**, never skip, without Docker    |
| `just test-e2e` | Docker, and Cypress's binary                    | Builds the images, boots the three compose files, runs four Cypress specs and tears the stack down. CI's `e2e` job does the same |
| `just ci`       | All of the above except the browser             | What to run before a PR: CI's self-checks, `rust`, `web` and supply-chain steps, in CI's order                                   |

```mermaid
flowchart LR
    V["just verify<br/>gates, seconds"] --> T["just test<br/>needs Docker"]
    T --> E["just test-e2e<br/>needs Docker + Cypress"]
    CI["just ci"] -.->|"covers"| V
    CI -.->|"covers"| T
    CI -.->|"does not cover"| E
```

The Tauri checkout plugin (`sdks/tauri/tauri-plugin-vpay-checkout`) is its own
Cargo workspace, so `just ci` never compiles its Rust half. Its TypeScript half
is reached by `pnpm -r` and is gated. For the rest, run
`just test-tauri-rust`, `just clippy-tauri-rust` and `just check-tauri-mobile`
by hand: none of them is in `just ci` or `just verify`. See
[Tauri checkout](/checkout/tauri).

The Helm chart's two recipes are outside `just ci` too, because each needs a
binary the workspace does not build: `just helm-check` (`helm` and
`kubeconform`, which fetches its schemas over the network) and, new in
v0.11.0, `just test-alert-rules` (`helm` and `promtool`), which runs
`promtool test rules` over a firing and a silent case for every alert the chart
renders. CI's `deploy (helm chart)` job runs both. See
[Deployment](/operate/deployment).
