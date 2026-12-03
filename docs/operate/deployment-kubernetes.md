---
title: Deployment on Kubernetes
description: "The shape of a Kubernetes deployment of vpay: what must exist before a pod starts, boot and migrations, probes, ports and shutdown."
status: partial
sources:
  - docs/flows/deployment.md
  - docs/adr/0004-musl-mimalloc.md
  - docs/adr/0014-builder-host-musl-triple.md
  - docs/adr/0022-surface-isolation-and-independent-scaling.md
  - docs/adr/0013-database-backups-and-retention.md
  - deploy/helm/vpay/README.md
  - docs/runbooks/release.md
  - .github/workflows/notify-docs.yml
  - docs/adr/0030-staff-sign-in-federates-to-an-oidc-provider.md
  - docs/runbooks/migrations.md
  - docs/status/gates.md
  - docs/runbooks/callback-endpoints.md
  - deploy/helm/vpay/ci/prometheusrule.test.yaml
  - deploy/helm/vpay/values.yaml
skills:
  - vpay-ops
  - vpay-tooling
---

# Deployment on Kubernetes

Part of [Deployment](/operate/deployment).

## The shape of a Kubernetes deployment

```mermaid
flowchart TD
  subgraph edge["Ingress or Gateway API HTTPRoute"]
    V1["/v1"]
    TOK["/v1/oauth/token — tighter limit-rps; mounted only with machine_tokens"]
    PRV["/provider — rail callbacks"]
  end
  subgraph chart["deploy/helm/vpay — rendered, never applied"]
    SRV["-server Deployment, vpay-server image"]
    WRK["-worker Deployment, same image, args worker"]
    MGT["-management, optional: /dash/v1"]
    CHK["-checkout, optional"]
    DSH["-dashboard, optional"]
    CM["ConfigMap: profile overlay, subPath"]
  end
  subgraph operator["Created by the operator — the chart makes none"]
    SEC["Secrets: database, signingKey, envelopeKeys, rails"]
    PG[("Postgres")]
  end
  V1 --> SRV
  TOK --> SRV
  PRV --> SRV
  CM --> SRV
  CM --> WRK
  SEC --> SRV
  SEC --> WRK
  SRV --> PG
  WRK --> PG
  MGT --> PG
  DSH -->|"sign-in calls from its server, in-cluster"| MGT
  VAAM["a registered service (vaam)"] -.->|"/svc/v1, in-cluster, serviceIngress.peers"| SRV
  WRK -->|"egress"| RAILS["MTN MoMo, Orange Money, Notch Pay"]
  SRV -->|"egress"| RAILS
  MGT -.->|"egress, staff SSO only"| IDP["OpenID Connect provider"]
```

The chart renders the server and worker always; the management tier, the
checkout page and the dashboard only behind their own `.enabled` flags (all off
by default). The management tier and the server autoscaler come from
[ADR-0022](vpay:docs/adr/0022-surface-isolation-and-independent-scaling.md),
which is still **Proposed**. The chart creates **no Secret and no database** —
backups, point-in-time recovery and retention are an obligation on whoever runs
Postgres, and the policy for them
([ADR-0013](vpay:docs/adr/0013-database-backups-and-retention.md)) is also only
proposed: no vpay database has ever been backed up.

### As a dependency of another chart

A wrapper chart can list this one under `dependencies:`. Helm hands the parent's
`global` values to every subchart and validates them against the subchart's
closed `values.schema.json`, so since vpay 0.6.0 the schema lists `global`.
Before that, every parent chart failed `helm lint` and `helm template` with
`additional properties 'global' not allowed`. **`global` has no effect**:
nothing in the chart reads it, and every other unknown key is still refused.
Configure vpay from the parent under the `vpay:` key. `just helm-check` lints
and renders a real parent chart that depends on this one by `file://` path; the
published OCI chart has not been consumed as a dependency from a registry.

### The console and the staff sign-in

Since <Release /> the console is a signed surface
([Dashboard authentication](/dashboard/authentication)), and the chart's part in
it is small:

- **`/svc/v1`, where a registered service pairs console keys, is served by
  `-server`**, the business tier, at the in-cluster origin vaam already dials.
  With `networkPolicy.enabled`, list the calling service in
  `networkPolicy.serviceIngress.peers`; a guard refuses a peer that selects
  everything. No HTTPRoute or Ingress publishes `/svc/v1`.
- **The management tier loads the envelope keys too**: its `/dash/v1` answers
  are sealed with the same pair as `/v1`'s.
- **A proxy in front of the management pod must not add an `Authorization`
  header**: a signed request that carries one is a `400`.
- **The dashboard's sign-in values**, `dashboard.clientId`,
  `dashboard.redirectUri`, `dashboard.scope` and `dashboard.ssoIssuer`, are
  rendered into the dashboard's environment only when set, and must equal the
  overlay's `dashboard_client` and `staff_auth.sso`. They matter only where the
  overlay serves `human_login`.
- **The merchant MCP endpoint is not in the chart.** Nothing in its values,
  NetworkPolicy, Ingress or compose sets the `mcp` surface; an `-mcp` workload is
  ADR-0033 step 6, not built ([MCP for agents](/api/mcp)).

### Staff single sign-on

Staff can sign in to the dashboard through an external OpenID Connect provider
where the overlay serves `human_login`
([Staff sign-in](/dashboard/authentication-staff#single-sign-on)).
**It is configured in the profile overlay, not in a chart value**: a
`staff_auth.sso` block in `config.overlay` is the whole switch, and a release
whose overlay has none renders exactly what it did before. Things the YAML
does not say:

- **The client secret is a `${VAR}` the overlay names**, so it is a key in the
  `rails.existingSecret` Secret. Add it before the overlay that writes the
  block rolls out: an unresolved `${…}` is exit 78 on every vpay process, not
  an empty string.
- **`redirect_uri` is the dashboard's callback**,
  `<dashboard.publicOrigin>/api/auth/sso/callback`, registered at the provider.
  The chart cannot check it; a mismatch fails at sign-in, not at install.
- **The pod that serves `/dash/v1` now calls the provider over HTTPS**:
  `-management` when it is enabled, otherwise `-server`. A public provider on
  port 443 is already reachable under the chart's default egress rules. A
  provider on a private address, in the cluster or on another port needs
  `networkPolicy.idpEgress`, which renders on that one pod only. It was
  deleted with SSO during this release's development and is restored as it
  stood.
- **The dashboard draws the button only with `dashboard.ssoIssuer` set**, to
  the issuer exactly as `staff_auth.sso.issuer` writes it.

None of this is on record as having run in a cluster or against a real provider
from this chart.

## What must exist before a pod can start

Both modes refuse to start rather than start half-configured:

| Needed                             | Supplied as                                                 | Missing ⇒                                                    |
| ---------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| `VPAY_CONFIG`                      | baked `ENV` in the image                                    | exit 78                                                      |
| `DATABASE_URL`                     | Secret (`database.existingSecret`)                          | exit 78, both modes                                          |
| Every `${VAR}` the config names    | Secret via `envFrom` (`rails.existingSecret`)               | exit 78, both modes                                          |
| The RS256 signing key              | Secret mounted as a **file** (`signingKey.existingSecret`)  | exit 78, server only                                         |
| The two Ed25519 envelope keys      | Secret mounted as **files** (`envelopeKeys.existingSecret`) | exit 78, wherever `/v1` or the management surface is mounted |
| Postgres, reachable and migratable | outside the chart                                           | exit 69                                                      |
| `worker.concurrency` ≤ 5           | chart value                                                 | exit 78, worker only — and a chart guard refuses it first    |

The signing keys are deliberately files, never environment values, and the
worker mounts none of them — it issues no tokens and seals no answers. The chart
generates no envelope key and fails the render unless
`envelopeKeys.existingSecret` names a Secret holding two **different** seeds.
Every merchant pins both public halves, so rotating them is a swap with no flag
day ([Signed requests](/api/signed-requests#rotation)).
[Configuration](/operate/configuration) explains the `${VAR}` rules.

**A Notch Pay overlay adds three keys to the rails Secret**: the public and
private keys and, since v0.12.0, the webhook endpoint's Hash Key
(`NOTCHPAY_HASH_KEY`, read as `credentials.callback_signing_secret`). Add each
to the Secret before rolling an overlay that references it, since an
unresolved placeholder is exit 78. A livemode deployment without the Hash Key
refuses to boot unless the overlay says `callbacks: { verify: off }`. Create
the value without a trailing newline (`--from-literal` or `printf %s`, not
`echo` into a file): a value with surrounding whitespace is refused with exit
78 too ([Notch Pay](/rails/notchpay-callbacks#webhook-signatures)).

## Boot, and migrations

```mermaid
flowchart LR
  A["signal handlers installed first"] --> B["parse flags and env"]
  B --> C["load and validate YAML"]
  C --> D["connect, run migrations"]
  D --> E["reconcile config into tables"]
  E --> F{"mode?"}
  F -->|"no subcommand"| G["bind VPAY_BIND, serve"]
  F -->|"worker"| H["start claim loop"]
  G --> O["last: bind :9090 for /livez and /metrics"]
  H --> O
```

**Migrations run at boot**, in both modes, through `sqlx::migrate!`, before the
listener binds — which is why the chart gives both workloads a startup probe
with a generous failure threshold. Two rules follow, and both bite on rollback:

- **There are no down-migrations.** An older image does not undo a migration a
  newer one ran; running old code against a new schema is unsupported and
  nothing checks for it.
- **A shipped migration file is never edited.** sqlx stores a hash of each
  file's bytes, comments included, and a changed file stops every database that
  applied the original from booting (exit 78). `MANIFEST.sha256` and
  `cargo xtask verify-migrations` make the rule a build failure; the
  [migrations runbook](/operate/runbooks-incidents#migrations) is the repair for a
  database already in that state.

`/livez` is bound _last_, so a liveness probe against a process still booting —
or about to exit 78 — is refused rather than answered `ok`.

## Probes, ports and shutdown

| Path           | Port | Answers                     | Role                     |
| -------------- | ---- | --------------------------- | ------------------------ |
| `GET /livez`   | 9090 | static `ok`, no database    | liveness, both workloads |
| `GET /metrics` | 9090 | Prometheus text             | scraping                 |
| `GET /healthz` | 8080 | `SELECT 1` against Postgres | readiness, server only   |

Metrics sit on a second port because `/metrics` names every rail, route and
error code, and 8080 is the one an Ingress fronts; the NetworkPolicy admits 9090
from the monitoring namespace only. **Nothing has ever scraped these metrics** —
the `ServiceMonitor` and `PrometheusRule` are off by default and every alert
threshold is proposed, not measured.

The `PrometheusRule` carries six alerts. The sixth, new in v0.11.0, is
`VpayCallbackEndpointUnconfirmed`: it fires when, for
`metrics.prometheusRule.callbackEndpointWindow` (`3h`, proposed), no pass of the
worker's `ensure_callbacks` job confirmed vpay's callback endpoint on a rail,
read from `vpay_callback_endpoint_checks_total{provider,state}`, the fourteenth
metric ([callback endpoints runbook](/operate/runbooks-incidents#callback-endpoints)). It
cannot fire for a rail whose `callbacks.register` is `off`, which is Notch
Pay's default since v0.12.0.

vpay emits fifteen metric names. The fifteenth, new in v0.12.0, is
`vpay_provider_callbacks_total{provider,verdict}`: one count per rail callback
that names a charge, with the rail's check's verdict (`verified`,
`verified_previous`, `not_checked`, `no_secret`, `invalid`, `unavailable`). A
steady `invalid` with no `verified` beside it is the deployment's own signing
secret gone stale, and `verified_previous` stops increasing once a rotation can
end. No alert reads it yet.
Since v0.11.0 `just test-alert-rules` renders all six and runs
`promtool test rules` against a firing and a silent case for each, in CI's
chart job. That proves each expression fires on the made-up series it is
written for, and nothing about the series a running vpay emits.

SIGTERM starts a drain bounded by `--shutdown-grace-seconds` (25 s). A non-zero
exit at the deadline means work was cut off, not that shutdown failed. The
chart's `grace-period` guard refuses to render unless
`terminationGracePeriodSeconds` (35) is at least the drain plus five seconds.
