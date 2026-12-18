---
title: Decisions on build and operations
description: ADRs 0004, 0013, 0014 and 0026.
status: partial
sources:
  - docs/adr/0004-musl-mimalloc.md
  - docs/adr/0013-database-backups-and-retention.md
  - docs/adr/0014-builder-host-musl-triple.md
  - docs/adr/0026-the-database-clock-schedules-jobs.md
skills:
  - vpay-conventions
---

# Decisions on build and operations

Part of [Architecture decisions](/guide/decisions).

- [0004](vpay:docs/adr/0004-musl-mimalloc.md) **Static musl with mimalloc.** Accepted, partly superseded. Shipping binaries are static musl in `FROM scratch` images. 0014 supersedes its architecture; an addendum retires its "two binaries" framing.
- [0013](vpay:docs/adr/0013-database-backups-and-retention.md) **Backups, PITR and retention.** **Proposed.** RPO 5 minutes or less, RTO 60 minutes or less, by continuous WAL archiving with point-in-time recovery. **Nothing is implemented and no backup has been taken.** <Status s="not-built" />
- [0014](vpay:docs/adr/0014-builder-host-musl-triple.md) **The builder's host musl triple.** Accepted. Build for the builder's own triple (`x86_64` or `aarch64`), never cross-compile, list every published triple in `.cargo/config.toml`.
- [0026](vpay:docs/adr/0026-the-database-clock-schedules-jobs.md) **The database's clock schedules jobs.** Accepted. Anything Postgres compares with its own `now()` is computed by Postgres (`now() + delay`), never stamped by the application host.
