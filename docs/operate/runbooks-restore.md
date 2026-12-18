---
title: "Runbooks: restore from backup"
description: Data loss or corruption, and the quarterly drill.
status: partial
sources:
  - docs/runbooks/restore-from-backup.md
skills:
  - vpay-ops
---

# Restore from backup {#restore-from-backup}

Part of [Runbooks: incidents](/operate/runbooks-incidents). **When:** data loss or corruption, and the quarterly drill ADR-0013 proposes.

- **No backup of any vpay database has ever been taken.** This page exists so the drill can run the first time there is one.
- Always restore into a scratch database; check that every ledger transaction balances and that `one_charge_per_intent` still holds before promoting it.
- Both modes migrate at boot, so pick and pin the image version _before_ starting anything. Start the server before the worker: a restored `resubmit_charge` job can move money.
- The signing-key Secret is the second restore input: a key the restored database already retired is exit 78.

_Evidence:_ its SQL ran against a scratch Postgres with a deliberately torn ledger transaction, which the check caught. [docs/runbooks/restore-from-backup.md](vpay:docs/runbooks/restore-from-backup.md) · background: [The ledger](/payments/ledger)
