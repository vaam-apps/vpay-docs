---
title: "Runbooks: migrations"
description: A process exits 78 with a modified migration.
status: partial
sources:
  - docs/runbooks/migrations.md
skills:
  - vpay-ops
---

# Migrations {#migrations}

Part of [Runbooks: incidents](/operate/runbooks-incidents). **When:** a process exits 78 at boot with `migration <n> was previously applied but has been modified`.

- A shipped migration file is never edited: sqlx hashes each file's whole bytes, comments included, and refuses a database whose recorded hash moved.
- The page repairs one known case (migration 0028, where only a comment changed) by writing the _current_ checksum into `_sqlx_migrations`. For any other version, do not copy it: check whether SQL changed first.
- Correct an applied migration with a new migration, never an edit.

_Evidence:_ its `UPDATE` is parsed out of the markdown and executed by the integration suite; the `kubectl` steps have run nowhere. [docs/runbooks/migrations.md](vpay:docs/runbooks/migrations.md)
