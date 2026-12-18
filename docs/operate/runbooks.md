---
title: Runbooks
description: Every operational procedure vpay ships, which one you need, and how much of it has ever been run.
status: partial
sources:
  - docs/runbooks/README.md
skills:
  - vpay-ops
  - vpay-docs-status
  - vpay-troubleshooting
---

# Runbooks

vpay ships fifteen runbooks. Each answers three questions: how do I know this is happening, what do I do, and how do I know it is fixed. This page is the index a human reads first, with the gist of each runbook and a link to the real procedure, which is where the SQL and the commands are.

::: warning Most of these have never been followed against a deployment
No `kubectl` or `helm` command in any runbook is on record as run against a cluster. [The evidence that does exist](/operate/runbooks-evidence).
:::

Agents load [vpay-ops](skill:vpay-ops); for what the pages claim, [vpay-docs-status](skill:vpay-docs-status); for a failing local stack, [vpay-troubleshooting](skill:vpay-troubleshooting).

- [Which runbook do I need?](/operate/runbooks-which)
- Planned changes: [release](/operate/runbooks-release), [deploy and rollback](/operate/runbooks-deploy), [signing key](/operate/runbooks-signing-key), [rail credentials](/operate/runbooks-rail-credentials)
- Status: [now](/operate/runbooks-status), [the rest](/operate/runbooks-status-more)
- [Incidents](/operate/runbooks-incidents), [running it yourself](/operate/runbooks-self-hosted)
