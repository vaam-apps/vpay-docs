---
title: "Deployment on Kubernetes: probes, ports and shutdown"
description: Port 9090 and 8080, and the drain on SIGTERM.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
---

# Probes, ports and shutdown {#probes-ports-and-shutdown}

Part of [Deployment on Kubernetes](/operate/deployment-kubernetes).

- **`GET /livez`**, port 9090: static `ok`, no database. Liveness, both workloads.
- **`GET /metrics`**, port 9090: Prometheus text. Scraping.
- **`GET /healthz`**, port 8080: `SELECT 1` against Postgres. Readiness, server only.

Metrics sit on a second port because `/metrics` names every rail, route and error code, and 8080 is the one an Ingress fronts; the NetworkPolicy admits 9090 from the monitoring namespace only. **Nothing has ever scraped these metrics**: the `ServiceMonitor` and `PrometheusRule` are off by default and every alert threshold is proposed, not measured.

SIGTERM starts a drain bounded by `--shutdown-grace-seconds` (25 s). A non-zero exit at the deadline means work was cut off, not that shutdown failed. The chart's `grace-period` guard refuses to render unless `terminationGracePeriodSeconds` (35) is at least the drain plus five seconds.
