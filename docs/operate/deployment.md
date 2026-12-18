---
title: "Deployment"
description: What a vpay release ships, how it boots, and how little of it is proven in a cluster.
status: partial
sources:
  - docs/flows/deployment.md
skills:
  - vpay-ops
  - vpay-tooling
---

# Deployment

This page describes how a vpay build becomes a running deployment. Read it with one fact in front of you.

::: warning Cluster runs are under test, not on record
The Helm chart renders, lints and validates against Kubernetes schemas in CI. vpay is now being tested for live use on some clusters (the owner's statement, 2026-10-21), but at <Release /> vpay records **no pod running** in one; the one cluster observation on record is a refusal. The places vpay is recorded as having booted are Docker Compose and plain host processes on developer machines, and CI. Treat everything marked unproven as unproven.
:::

Agents load [vpay-ops](skill:vpay-ops); for compose files and `just` recipes, [vpay-tooling](skill:vpay-tooling).

- [What ships](/operate/deployment-images), [the worker and the Node images](/operate/deployment-worker)
- [Local and CI: compose](/operate/deployment-compose)
- [The release pipeline](/operate/deployment-release), [what has happened](/operate/deployment-release-done)
- [What can go wrong](/operate/deployment-problems)
- Status: [now](/operate/deployment-status), [the rest](/operate/deployment-status-more); [go deeper](/operate/deployment-deeper)
- [Deployment on Kubernetes](/operate/deployment-kubernetes)
