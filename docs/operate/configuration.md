---
title: Configuration
description:
  How vpay is configured — YAML in git, one overlay file per profile, `${VAR}`
  placeholders that refuse to boot when unresolved, and the rules that stop a
  half-configured gateway from serving traffic.
status: partial
sources:
  - docs/flows/configuration.md
  - docs/adr/0003-yaml-configuration.md
  - docs/adr/0012-rail-configuration-requirements-in-config.md
  - config/application.yml
  - config/application-sandbox.yml
  - config/application-live.yml
  - config/application-notchpay-sandbox.yml
  - docs/rfc/0013-vpay-registers-its-own-callbacks.md
  - docs/rfc/0014-verifying-rail-callbacks.md
  - docs/rfc/0008-payment-method-routing.md
skills:
  - vpay-ops
---

# Configuration

Everything that decides where money goes — which rails exist, their hosts and
credentials, which merchants may authenticate, where webhooks are sent — lives
in YAML files in git, is loaded once at boot, and is validated hard enough that
a bad file stops the process before it binds a port. There is no admin UI and
the dashboard cannot change any of it
([ADR-0003](vpay:docs/adr/0003-yaml-configuration.md)). A change is a reviewed
pull request and a redeploy, which is the point: configuration gets diffs,
review and rollback, and a half-configured gateway never serves traffic.

Agents working on configuration should load [vpay-ops](skill:vpay-ops).

This page continues on [Configuration: credentials and boot rules](/operate/configuration-credentials).

## Two layers: flags, then the file

Both processes — `vpay-server` in its default `serve` mode and the same binary
run as `vpay-server worker` — first parse a small CLI in which every flag also
resolves from an environment variable, an explicit flag beating its variable.
The two modes share one flag definition, so they cannot drift on a name or a
default.

| Flag                                            | Env var                               | Default        |
| ----------------------------------------------- | ------------------------------------- | -------------- |
| `--bind` (serve only)                           | `VPAY_BIND`                           | `0.0.0.0:8080` |
| `--database-url`                                | `DATABASE_URL`                        | none           |
| `--profile`                                     | `VPAY_PROFILE`                        | `sandbox`      |
| `--config`                                      | `VPAY_CONFIG`                         | none           |
| `--observability-bind`                          | `VPAY_OBSERVABILITY_BIND`             | `0.0.0.0:9090` |
| `--oauth-signing-key-file` (serve only)         | `VPAY_OAUTH_SIGNING_KEY_FILE`         | none           |
| `--envelope-signing-key-file` (serve only)      | `VPAY_ENVELOPE_SIGNING_KEY_FILE`      | none           |
| `--envelope-signing-key-next-file` (serve only) | `VPAY_ENVELOPE_SIGNING_KEY_NEXT_FILE` | none           |
| `--log-filter`                                  | `RUST_LOG`                            | `info`         |
| `--log-format` (`json` or `text`)               | `VPAY_LOG_FORMAT`                     | `json`         |
| `--shutdown-grace-seconds`                      | `VPAY_SHUTDOWN_GRACE_SECONDS`         | `25`           |
| `--worker-concurrency` (worker only)            | `VPAY_WORKER_CONCURRENCY`             | `4`            |

`cargo run -p vpay-server -- --help` prints the live set and beats this table if
they ever disagree. Everything else — rails, merchants, the ways in, checkout,
the console — is in the YAML file `--config` names.

The two envelope flags, new in <Release />, name the seeds of vpay's two Ed25519
**response keys**: the signed `/v1`, `/dash/v1` and `/svc/v1` seal every answer
with one of them, and every client pins both public halves, so a rotation is a
swap rather than a flag day ([Signed requests](/api/signed-requests#the-keys)).
They are files, not values, for the same Secret-mount reason as the RS256 key,
and `serve` refuses to start (exit `78`) when one is missing or malformed, or
when the two are the same seed. Both public keys are logged at `info` at boot.
`cargo xtask gen-envelope-key --out <dir> --name <stem>` writes a `.seed` and a
`.pub`. A merchant's own signing key is a different pair, registered as
`merchant_clients[].cose_keys`.

## A profile selects a file, never a code path

vpay borrows Spring Boot's idiom: `config/application.yml` is the base, and
`application-{profile}.yml` in the same directory is deep-merged over it. The
rule that makes this safe is strict: **a profile may select values, never
behaviour.** There is a sandbox _environment_ — a deployment whose YAML points
at rail sandboxes or WireMock, with its own database — but there is no sandbox
_mode_: no `if (sandbox)`, no code that exists only outside production.

```mermaid
flowchart LR
  IMG["one image, one binary"] --> S["--profile sandbox"]
  IMG --> L["--profile live"]
  S --> SY["application.yml + application-sandbox.yml"]
  L --> LY["application.yml + application-live.yml"]
  SY --> SD[("its own database")]
  LY --> LD[("its own database")]
```

Two merge details matter when you write an overlay. Dictionaries merge key by
key, so an overlay only needs the keys that differ. **Lists replace wholesale**
— `providers` and `merchant_clients` in an overlay are the complete lists for
that profile, which is why `config/application-live.yml` restates its one
merchant and one rail in full.

The repository ships four files. `application.yml` is deliberately
sandbox-shaped (`livemode: false`, rail hosts pointing at the compose WireMock
stubs). `application-sandbox.yml` is the CLI's default profile.
`application-live.yml` is a _prod-shaped local_ overlay: it still has
`livemode: false`, but points `mtn_momo` at MTN's real sandbox — it is what the
[live sandbox runbook](/operate/runbooks-self-hosted#live-sandbox-test) runs.
`application-notchpay-sandbox.yml`, new in v0.9.0, does the same for
`notchpay` and Notch Pay's real sandbox, with `notchpay` as its only rail; it is
what the [Notch Pay sandbox runbook](/operate/runbooks-self-hosted#test-notch-pay-against-its-sandbox)
runs. It took six test-mode payments through Notch Pay's sandbox on 2026-10-21
and -22. It sets the rail's `callbacks.register` to `check`, so a worker
started for the runbook lists the sandbox account's webhook endpoints but never
creates one; registering is a deliberate step of the runbook (B4), which
changes that line to `ensure`. It configures no webhook signing secret, so
vpay's signature check answers `NoSecret` under it. None of the four is a
production configuration.

## How a configuration is resolved at boot

```mermaid
flowchart TD
  A["parse flags and env vars"] --> B["read config/application.yml"]
  B --> C{"application-PROFILE.yml exists?"}
  C -->|yes| D["deep-merge the overlay"]
  C -->|"no — silently accepted"| E
  D --> E["resolve every ${VAR} from the environment"]
  E -->|"a name is unset"| X78["exit 78: fix the deploy"]
  E --> F["Config::validate_all"]
  F -->|"a rule fails"| X78
  F --> G["join YAML rails against the linked adapters"]
  G -->|"no adapter, or incoherent capabilities"| X78
  G --> H["serve only: load the RS256 signing key"]
  H -->|"missing, unreadable, not RSA, under 2048 bits"| X78
  H --> H2["serve only: load the two Ed25519 response keys"]
  H2 -->|"missing, malformed, or the same seed twice"| X78
  H2 --> I["connect to Postgres, run migrations"]
  I -->|"no DATABASE_URL"| X78
  I -->|"unreachable"| X69["exit 69: wait for Postgres"]
  I --> J["reconcile currencies and providers, one advisory-locked transaction"]
  J -.->|"not built"| K["record a config hash"]
  J --> L["bind listeners and serve"]
```

The exit codes are a contract an operator can act on: **78 means fix the
deployment, and restarting will not help; 69 means the database is not there
yet, and waiting is correct.** Every configuration failure in the diagram is
checked before the database is contacted except the missing `DATABASE_URL`,
which is raised at the connection step and is still 78.

**Unresolved placeholders are fatal, never empty.** vpay's resolver has no
default syntax: a `${VAR}` naming an unset variable is
`ConfigError::UnresolvedPlaceholder`, exit 78, in both modes. An empty
subscription key would otherwise fail much later, at a first charge, looking
like a rail outage. _Empty_ is a value, though — only _unset_ refuses to boot.

**Reconcile is the mirror, configuration is the authority.** After migrations,
both modes make the `currencies` and `providers` tables match the YAML in one
transaction under a Postgres advisory lock, so replicas booting together cannot
interleave. A rail present in the file is upserted; a rail removed from it is
set `enabled = false` rather than deleted, because a rail that has ever taken
money must stay nameable. Capabilities (flow, refund support) come from the
linked adapter, never from YAML ([the provider port](/rails/provider-port)).

## The checkout page reads its own files

`frontends/apps/checkout` — the container serving the payment page — does not
read `application.yml`. It reads `branding.yaml` and `config.yaml` (defaults
under `/etc/vpay/checkout/`, examples in `config/checkout/`) with the opposite
policy: a bad value costs that one key and a `WARN`, and the page still renders.
Nothing reconciles its copy of `checkout.public_base_url` with the server's.
**The Helm chart templates no ConfigMap for either file**, so a Kubernetes
deployment has no supported way to supply them yet. See
[Hosted checkout](/checkout/hosted).

## What can go wrong

- **A typo in the profile boots cleanly on the baked sandbox file.** A missing
  overlay is not an error, so `VPAY_PROFILE=prodcution` yields a healthy pod
  with WireMock rail hosts and placeholder merchant keys. Nothing detects it;
  check the rendered mount path against `VPAY_PROFILE` before you deploy
  ([Deployment](/operate/deployment#what-can-go-wrong)).
- **A stale `VPAY_PUBLIC_BASE_URL` is silently ignored.** The flag was removed;
  the issuer comes from `deployment.public_base_url` in YAML.
- **No replica can tell it booted from a different file.** The config hash that
  would detect it is not built.
- **Changing a rail's host, currency or payee under in-flight charges.** The
  flow page classes these as identity-defining — a charge submitted to host A
  must be polled at host A — while credentials, TTLs and webhook endpoints are
  safe to change. Nothing described in its Status section enforces this; plan
  such changes for when no charge is in flight.

## Status in this release

| Part                                                       | Status                   | Evidence                                                                                                                                                                            |
| ---------------------------------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CLI / env layer                                            | <Status s="built" />     | Flag parsing, env resolution and precedence tested in `vpay-config`                                                                                                                 |
| YAML load, overlay, `${VAR}` resolution, validation        | <Status s="built" />     | `Config::load` wired into both modes; exit 78 proven by subprocess tests                                                                                                            |
| Reconcile into `currencies` / `providers`                  | <Status s="built" />     | Advisory-locked, one transaction; proven against real Postgres                                                                                                                      |
| Livemode guard rules                                       | <Status s="partial" />   | Implemented and unit-tested; no livemode deployment has ever booted                                                                                                                 |
| Config hash (detect replicas on different files)           | <Status s="not-built" /> | "Nothing records or compares one"                                                                                                                                                   |
| `providers[].callbacks.register` and its two boot refusals | <Status s="partial" />   | Parsed, defaulted per adapter and refused in unit and integration tests; the pass it drives has met a WireMock Notch Pay only                                                       |
| Callback signing settings and their six boot refusals      | <Status s="partial" />   | Each refusal tested in `boot.rs` in both modes and mutation-checked; the check they configure verified four real sandbox webhooks offline (2026-10-24), none through a running vpay |
| `routing.weights` and its six refusals                     | <Status s="partial" />   | Each refusal tested and mutation-checked; the weight is the score's only component, and the fee is not built                                                                        |
| `merchant_clients[].cose_keys` and its two boot refusals   | <Status s="built" />     | Each refusal unit-tested in `vpay-config`; the signed `/v1` reads them on every request. The base file leaves the list empty, so its placeholder merchant can sign nothing          |
| `auth.methods` and its refusals, the misplaced-key fix     | <Status s="built" />     | One fixture per rule in `vpay-config` (20 refusal fixtures and 5 loading ones at VPA-1, more since for `human_login` and the misplaced key)                                         |
| The two envelope key flags                                 | <Status s="built" />     | `a_missing_envelope_key_flag_is_exit_78_naming_the_flag`, `identical_or_malformed_envelope_keys_are_exit_78_without_echoing_them`                                                   |
| `dashboard:` and `service_clients:`                        | <Status s="partial" />   | Validated and read by the console's integration suites; no service has paired a key, and vaam's side is not built                                                                   |
| Hot reload                                                 | <Status s="not-built" /> | By design: a config change is a redeploy                                                                                                                                            |
| Checkout-page files in Kubernetes                          | <Status s="not-built" /> | The chart templates no ConfigMap for them                                                                                                                                           |

The full record, including every test name, is the Status section of
[docs/flows/configuration.md](vpay:docs/flows/configuration.md#status).

## Go deeper

- [docs/flows/configuration.md](vpay:docs/flows/configuration.md) — the flow,
  boot order and every refusal rule
- [ADR-0003: administration is YAML in git](vpay:docs/adr/0003-yaml-configuration.md)
- [ADR-0012: rail configuration requirements in config](vpay:docs/adr/0012-rail-configuration-requirements-in-config.md)
- [config/application.yml](vpay:config/application.yml),
  [config/application-sandbox.yml](vpay:config/application-sandbox.yml),
  [config/application-live.yml](vpay:config/application-live.yml),
  [config/application-notchpay-sandbox.yml](vpay:config/application-notchpay-sandbox.yml)
  — all four read as annotated examples
- [Deployment](/operate/deployment) — how the file and its secrets reach a pod
- Skill: [vpay-ops](skill:vpay-ops)
