---
title: Deployment
description:
  What a vpay release ships — three images, a Helm chart, compose files — how it
  boots, what it needs around it, and how little of it is proven in a
  cluster.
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

# Deployment

This page describes how a vpay build becomes a running deployment: what the
images contain, what has to exist around them, the order a process boots in, and
the guards that stop a bad configuration before it becomes an outage. Read it
with one fact in front of you.

::: warning Cluster runs are under test, not on record
The Helm chart renders, lints and validates against Kubernetes schemas in CI.
vpay is now being tested for live use on some clusters (the owner's statement,
2026-10-21), but at <Release /> vpay records **no pod running** in one — the
one cluster observation on record is a refusal, below. The places vpay is
recorded as having booted are Docker Compose and plain host processes on
developer machines, and CI. Treat everything this page marks unproven as
unproven.
:::

Agents working on deployment should load [vpay-ops](skill:vpay-ops); for the
compose files and `just` recipes, [vpay-tooling](skill:vpay-tooling).

This page continues on [Deployment on Kubernetes](/operate/deployment-kubernetes).

## What ships

Three images, published to `ghcr.io/vaam-apps/vpay-{server,dashboard,checkout}`:

| Image            | Base             | Contents                                                                                                 |
| ---------------- | ---------------- | -------------------------------------------------------------------------------------------------------- |
| `vpay-server`    | `scratch`        | One static musl binary with mimalloc, plus `config/` baked at `/config`. Runs **both** backend workloads |
| `vpay-dashboard` | `node:24-alpine` | The staff dashboard's Next.js standalone server                                                          |
| `vpay-checkout`  | `node:24-alpine` | vpay's own hosted/embedded payment page                                                                  |

The backend image has no shell, no package manager and no writable path
([ADR-0004](vpay:docs/adr/0004-musl-mimalloc.md)). Everything is observed from
outside the container — there is no `HEALTHCHECK` and no `kubectl exec` — and it
runs as the raw UID `65532` because `scratch` has no `/etc/passwd`. The binary
is built for the builder's _own_ musl target triple, so amd64 and arm64 are both
native builds rather than cross-compiles
([ADR-0014](vpay:docs/adr/0014-builder-host-musl-triple.md)).

**The worker is the server image with one argument.** `vpay-server` serves HTTP;
`vpay-server worker` runs the job loop. In compose that is
`command: ["worker"]`; in the chart it is `args: ["worker"]` — never `command:`,
which in Kubernetes replaces the entrypoint (measured: that spelling exits 127).
A separate `vpay-worker` image existed until it was retired; its GHCR package is
frozen and nothing publishes to it.

**The two Node images run as the numeric `USER 1000:1000`.** Each Deployment
sets `runAsNonRoot` with no UID of its own, and the kubelet cannot verify a
_named_ user against it: on 2026-10-18, on a real cluster with chart 0.6.0 and
`dashboard.enabled: true`, it refused the image that said `USER node`. Both
stages now say `USER 1000:1000`. No dashboard or checkout pod has yet been seen
starting under `runAsNonRoot: true`; `docker run`, which makes no such check, is
all the evidence so far.

## Local and CI: compose

Compose is the only containerised shape that has run the whole stack. The two
sandbox runs, MTN's and Notch Pay's, were made with the server and worker as
host processes against a local Postgres, not with these files:

| File               | Adds                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------- |
| `compose.yml`      | Postgres and the three WireMock rail stubs: MTN, Orange and Notch Pay                              |
| `compose.e2e.yml`  | `vpay-server`, `vpay-worker`, a WireMock webhook receiver, dashboard, checkout page, the demo shop |
| `compose.demo.yml` | The overlay `just demo`, `just test-e2e` and CI's `e2e` job run under                              |

Every rail and every webhook receiver in these stacks is a `wiremock/wiremock`
container reached over HTTP. See the [demo runbook](/operate/runbooks-self-hosted#demo).

## The release pipeline

`.github/workflows/release.yml` is the only thing that publishes.

```mermaid
flowchart TD
  M["merge to master"] --> B["build each image natively, amd64 and arm64"]
  T["push a v* tag"] --> B
  B --> MG["merge job: manifest list, tags, cosign sign keyless"]
  M -.->|"tags edge, sha-40hex"| MG
  T -.->|"tags 1.2.3, 1.2, sha-40hex"| MG
  MG --> PC["publish-chart, tags only"]
  PC --> OCI["oci://ghcr.io/vaam-apps/charts/vpay"]
  T --> NPM["publish-node-sdk, publish-stripe-js-sdk"]
  T -.->|"separate workflow, cannot block"| ND["notify-docs.yml: repository_dispatch to vpay-docs"]
```

There is deliberately no `latest` tag and no `edge` chart: a real deployment
pins an image digest and a chart `--version`. Signing is keyless cosign over the
GitHub OIDC token, so verification names the workflow, not a key — and only the
manifest-list digest is signed, not the per-architecture children. The chart's
`version:`, its `appVersion` and the git tag must all agree or `publish-chart`
refuses; its republish guard distinguishes "already published and signed" (stop)
from "published, not signed" (resume signing).

What has happened: the workflow has run on `master` and on tags, pushed and
signed images, and published and signed a chart. What has **not**: nobody has
run `cosign verify` against anything this repository produced, nobody has pulled
an image, and GHCR package visibility is unmeasured. The
[release runbook](/operate/runbooks#release) is the procedure.

A `v*` tag also triggers
[`notify-docs.yml`](vpay:.github/workflows/notify-docs.yml), a separate workflow
that tells this documentation site a release landed (a `repository_dispatch` of
type `vpay-release` to vaam-apps/vpay-docs). It has no `needs:` and no shared
concurrency with `release.yml`, so it cannot hold up or fail a release, and a
release that leaves these docs stale still ships. The release runbook at <Release />
records it as run on every `v*` tag from v0.5.0 to v0.10.2, each
run followed by a `release-parity` dispatch here; this site's own runs show the
same for v0.10.3, v0.10.4 and v0.11.0
([How these docs stay current](/about/parity)).

Installing from the registry takes the shape the chart README gives:

```bash
helm upgrade --install vpay oci://ghcr.io/vaam-apps/charts/vpay --version "$VERSION" -f your-values.yaml
```

## What can go wrong

- **A profile typo boots on sandbox configuration and reports healthy.** The
  overlay is merged only if the file exists; a wrong `VPAY_PROFILE` gives
  WireMock rail hosts and placeholder merchant keys with no error. Check the
  rendered mount path against `VPAY_PROFILE` in `helm template` output.
- **Mounting a ConfigMap _at_ `/config` deletes the baked base file.** The
  overlay must be a single-file `subPath` mount; the chart does this, and adds a
  checksum annotation so an edit rolls the pods (a `subPath` mount never updates
  in place).
- **An autoscaler can exhaust Postgres connections before CPU.** Each process
  holds a pool of 10 connections; the `connection-budget` guard compares
  `(maxReplicas + management + worker) × 10` against the database's budget.
- **Rolling the signing-key Secret back to a retired key crash-loops the server
  with exit 78.** Roll forward instead.
- **An un-upgraded cluster keeps pulling the frozen `vpay-worker` image**
  against a newer server and schema. Deleting that package is an open maintainer
  action.
- **Every rail callback 404s if `/provider` is not routed.** The chart now
  routes it by default and a guard refuses to turn it off silently.

## Status in this release

| Part                                                     | Status                   | Evidence                                                                                                                                                                        |
| -------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Images built, published, signed by `release.yml`         | <Status s="partial" />   | Runs green on `master` and tags; no pull, no `cosign verify` ever                                                                                                               |
| Helm chart                                               | <Status s="unproven" />  | `just helm-check`: lint, renders, its named guards (two new in <Release />: the envelope-keys Secret and the `/svc/v1` ingress peers), kubeconform — never applied to a cluster |
| Chart published to OCI registry                          | <Status s="partial" />   | Published and signed on a tag; signature never verified                                                                                                                         |
| Compose (local and CI)                                   | <Status s="built" />     | Boots in CI's `e2e` job and `just demo`                                                                                                                                         |
| Metrics and alerts                                       | <Status s="unproven" />  | Series emitted and asserted in tests; the six rules tested by `promtool` against synthetic series in CI; never scraped, never evaluated against vpay's own series               |
| Management tier and autoscaling (ADR-0022)               | <Status s="unproven" />  | Rendered and guarded; the ADR is Proposed                                                                                                                                       |
| As a subchart of another chart                           | <Status s="partial" />   | A `file://` parent that sets `global` lints and renders in `just helm-check`                                                                                                    |
| Staff SSO configuration and IdP egress                   | <Status s="unproven" />  | Renders byte-identical without the block; never booted in a cluster or against a real IdP                                                                                       |
| Envelope keys, `/svc/v1` peers, dashboard sign-in values | <Status s="unproven" />  | Rendered and guarded; never applied to a cluster                                                                                                                                |
| The `mcp` surface                                        | <Status s="not-built" /> | Nothing in the chart or compose sets it                                                                                                                                         |
| Database backups                                         | <Status s="not-built" /> | ADR-0013 proposed; no backup has ever been taken                                                                                                                                |

The full record is the Status section of
[docs/flows/deployment.md](vpay:docs/flows/deployment.md#status) and the chart's
own [README](vpay:deploy/helm/vpay/README.md).

## Go deeper

- [docs/flows/deployment.md](vpay:docs/flows/deployment.md) — images, boot,
  guards, observability
- [deploy/helm/vpay/README.md](vpay:deploy/helm/vpay/README.md) — every rendered
  object and value
- [docs/runbooks/release.md](vpay:docs/runbooks/release.md) — tagging,
  verifying, pinning
- [docs/runbooks/migrations.md](vpay:docs/runbooks/migrations.md) — the
  immutability rule
- [ADR-0004](vpay:docs/adr/0004-musl-mimalloc.md),
  [ADR-0014](vpay:docs/adr/0014-builder-host-musl-triple.md),
  [ADR-0022](vpay:docs/adr/0022-surface-isolation-and-independent-scaling.md),
  [ADR-0013](vpay:docs/adr/0013-database-backups-and-retention.md)
- [Runbooks](/operate/runbooks) — every operational procedure
- Skills: [vpay-ops](skill:vpay-ops), [vpay-tooling](skill:vpay-tooling)
