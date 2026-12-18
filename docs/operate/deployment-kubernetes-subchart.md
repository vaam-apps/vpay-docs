---
title: "Deployment on Kubernetes: as a dependency"
description: A wrapper chart, and the global values it hands down.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# As a dependency of another chart {#as-a-dependency-of-another-chart}

Part of [The shape of a Kubernetes deployment](/operate/deployment-kubernetes-shape). A wrapper chart can list this one under `dependencies:`. Helm hands the parent's `global` values to every subchart and validates them against the subchart's closed `values.schema.json`, so since vpay 0.6.0 the schema lists `global`. Before that, every parent chart failed `helm lint` and `helm template` with `additional properties 'global' not allowed`.

**`global` has no effect**: nothing in the chart reads it, and every other unknown key is still refused. Configure vpay from the parent under the `vpay:` key. `just helm-check` lints and renders a real parent chart that depends on this one by `file://` path; the published OCI chart has not been consumed as a dependency from a registry.
