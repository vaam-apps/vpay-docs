---
title: "Runbooks: status in this release"
description: Demo, queue, deploy and alert runbooks.
status: partial
sources:
  - docs/runbooks/README.md
skills:
  - vpay-ops
---

# Status in this release {#status-in-this-release}

Part of [Runbooks](/operate/runbooks). More: [the rest](/operate/runbooks-status-more).

- **Demo, checkout, live sandbox test** <Status s="partial" />: executed end to end on one machine, the demo and the live sandbox test before the signed `/v1` of this release and not re-run since by hand (the live sandbox test against MTN not at all); checkout and the demo stack in CI via Cypress.
- **Worker queue, webhook failures, migrations, restore** <Status s="partial" />: SQL executed against real Postgres; procedures never followed on a deployment.
- **Deploy/rollback, both rotations, release** <Status s="unproven" />: written from the chart and code; no `kubectl`/`helm` step ever run against a cluster.
- **Unresolved charges, provider error rate, callback endpoints** <Status s="unproven" />: rules tested by `promtool` against synthetic series only; never evaluated against vpay's own metrics; thresholds proposed.
