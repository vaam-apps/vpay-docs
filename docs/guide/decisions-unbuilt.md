---
title: Decisions not built
description: Where an ADR describes work that does not exist yet.
status: not-built
sources:
  - docs/adr/0013-database-backups-and-retention.md
  - docs/adr/0008-dashboard-scope.md
skills:
  - vpay-conventions
---

# Decisions not built

Part of [Architecture decisions](/guide/decisions).

| Decision                         | Status                   | Evidence                                                     |
| -------------------------------- | ------------------------ | ------------------------------------------------------------ |
| 0008 dashboard per-record writes | <Status s="not-built" /> | The 2026-09-20 addendum says `/dash/v1` mounts reads only.   |
| 0013 backups, PITR, retention    | <Status s="not-built" /> | Status _Proposed_. No backup, restore or drill has happened. |
| 0022 surface isolation           | <Status s="partial" />   | Status _Proposed_, three decisions open.                     |
| 0012 rail config keys            | <Status s="partial" />   | Interim exception to 0002.                                   |

Partly built: [routing](/guide/decisions-routing), [Notch Pay](/guide/decisions-notchpay), [signed messages](/guide/decisions-signed), [surfaces and agents](/guide/decisions-surfaces).
