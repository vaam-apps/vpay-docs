---
title: "Deployment on Kubernetes: alerts"
description: The six PrometheusRule alerts, and what promtool proves.
status: partial
sources:
  - docs/flows/deployment.md
  - deploy/helm/vpay/ci/prometheusrule.test.yaml
  - docs/runbooks/callback-endpoints.md
skills:
  - vpay-ops
---

# Alerts {#alerts}

Part of [Probes, ports and shutdown](/operate/deployment-kubernetes-probes). The `PrometheusRule` carries six alerts. The sixth, new in v0.11.0, is `VpayCallbackEndpointUnconfirmed`: it fires when, for `metrics.prometheusRule.callbackEndpointWindow` (`3h`, proposed), no pass of the worker's `ensure_callbacks` job confirmed vpay's callback endpoint on a rail, read from `vpay_callback_endpoint_checks_total{provider,state}`, the fourteenth metric ([callback endpoints runbook](/operate/runbooks-callbacks#callback-endpoints)). It cannot fire for a rail whose `callbacks.register` is `off`, which is Notch Pay's default since v0.12.0.

Since v0.11.0 `just test-alert-rules` renders all six and runs `promtool test rules` against a firing and a silent case for each, in CI's chart job. That proves each expression fires on the made-up series it is written for, and nothing about the series a running vpay emits.
