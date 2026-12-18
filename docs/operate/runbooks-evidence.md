---
title: "Runbooks: the evidence"
description: What has and has not been run.
status: partial
sources:
  - docs/runbooks/README.md
  - deploy/helm/vpay/ci/prometheusrule.test.yaml
skills:
  - vpay-ops
---

# The evidence behind the runbooks

Part of [Runbooks](/operate/runbooks).

::: warning Most of these have never been followed against a deployment
vpay is being tested on some clusters (the owner's statement, 2026-10-21), but no `kubectl` or `helm` command in any runbook is on record as run against one. The evidence that does exist is narrower and is named in each section: SQL executed against a scratch Postgres, states produced by integration tests, and three procedures (the demo, the checkout integration and the MTN sandbox test) that have genuinely been run end to end on one machine. A fourth, the Notch Pay sandbox test, has been run against Notch Pay's sandbox, except that no webhook has reached a running vpay and vpay's own endpoint registration (B4) has not run. Every alert threshold is proposed. Since v0.11.0 each of the six alert rules is tested by `promtool` against **synthetic** series, which proves each expression fires on the series it is written for; no Prometheus has ever scraped a vpay process.
:::
