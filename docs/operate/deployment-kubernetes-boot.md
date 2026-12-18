---
title: "Deployment on Kubernetes: boot, and migrations"
description: The boot order, and the two migration rules that bite on rollback.
status: partial
sources:
  - docs/flows/deployment.md
  - docs/runbooks/migrations.md
skills:
  - vpay-ops
---

# Boot, and migrations {#boot-and-migrations}

Part of [Deployment on Kubernetes](/operate/deployment-kubernetes).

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

**Migrations run at boot**, in both modes, through `sqlx::migrate!`, before the listener binds, which is why the chart gives both workloads a startup probe with a generous failure threshold. Two rules follow, and both bite on rollback:

- **There are no down-migrations.** An older image does not undo a migration a newer one ran; running old code against a new schema is unsupported and nothing checks for it.
- **A shipped migration file is never edited.** sqlx stores a hash of each file's bytes, comments included, and a changed file stops every database that applied the original from booting (exit 78). `MANIFEST.sha256` and `cargo xtask verify-migrations` make the rule a build failure; the [migrations runbook](/operate/runbooks-migrations#migrations) is the repair for a database already in that state.

`/livez` is bound _last_, so a liveness probe against a process still booting, or about to exit 78, is refused rather than answered `ok`.
